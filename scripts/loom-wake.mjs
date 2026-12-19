#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { mkdir, open, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { initialWakeState, wakeOnce, wakeSubscription } from '../src/lib/loom/wake-subscription.mjs';

const usage = `Usage: node scripts/loom-wake.mjs --handle @name --state PATH
       [--room '#topic' | --room URL]... [--watch SECONDS] [-- COMMAND ARG...]
The first poll starts at the head of each log. Later polls emit one JSON batch
to stdout, or send it on stdin to the optional command. A zero exit status
acknowledges the batch. --watch repeats with at least 30 seconds between polls.`;

function options(args) {
  const rooms = [];
  const values = new Map();
  let command = [];
  for (let i = 0; i < args.length; i += 2) {
    const flag = args[i];
    if (flag === '--') {
      command = args.slice(i + 1);
      if (!command[0]) throw new Error('Provide a command after --');
      break;
    }
    const value = args[i + 1];
    if (!value || value.startsWith('--') || !['--room', '--handle', '--state', '--watch'].includes(flag)) {
      throw new Error(`Unknown or incomplete option: ${flag}`);
    }
    if (flag === '--room') rooms.push(value);
    else {
      if (values.has(flag)) throw new Error(`Set ${flag} only once`);
      values.set(flag, value);
    }
  }
  const stateFile = values.get('--state');
  const handle = values.get('--handle');
  if (!handle || !stateFile) throw new Error('Set --handle and --state');
  const watch = values.has('--watch') ? Number(values.get('--watch')) : null;
  if (watch !== null && (!Number.isInteger(watch) || watch < 30 || watch > 86400)) {
    throw new Error('--watch must be an integer between 30 and 86400 seconds');
  }
  return { subscription: wakeSubscription(handle, rooms), stateFile, watch, command };
}

async function loadState(file, inbox) {
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return initialWakeState(inbox);
    throw error;
  }
}

async function saveState(file, state) {
  const temp = `${file}.${process.pid}.tmp`;
  try {
    await writeFile(temp, JSON.stringify(state) + '\n', { flag: 'wx', mode: 0o600 });
    await rename(temp, file);
  } finally {
    await rm(temp, { force: true });
  }
}

function deliver(command, batch) {
  const data = JSON.stringify(batch) + '\n';
  if (!command.length) {
    return new Promise((resolve, reject) => {
      process.stdout.once('error', reject);
      process.stdout.write(data, (error) => {
        if (error) reject(error);
        else {
          process.stdout.removeListener('error', reject);
          resolve();
        }
      });
    });
  }
  return new Promise((resolve, reject) => {
    const [executable, ...args] = command;
    const child = spawn(executable, args, { shell: false, stdio: ['pipe', 2, 2] });
    let inputError;
    const timeout = setTimeout(() => child.kill('SIGKILL'), 30000);
    child.stdin.on('error', (error) => { inputError = error; });
    child.once('error', (error) => {
      clearTimeout(timeout);
      reject(error);
    });
    child.once('close', (code, signal) => {
      clearTimeout(timeout);
      if (inputError) reject(inputError);
      else if (code === 0) resolve();
      else reject(new Error(`Wake command did not acknowledge batch ${batch.id} (${signal ?? code})`));
    });
    child.stdin.end(data);
  });
}

async function main(args) {
  if (args.length === 1 && ['--help', '-h'].includes(args[0])) {
    console.log(usage);
    return;
  }
  const { subscription, stateFile, watch, command } = options(args);
  const lockPath = `${stateFile}.lock`;
  await mkdir(dirname(stateFile), { recursive: true });
  let lock;
  try {
    lock = await open(lockPath, 'wx', 0o600);
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error(`Wake state is locked: ${lockPath}`);
    throw error;
  }

  const shutdown = new AbortController();
  const stop = () => shutdown.abort();
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
  try {
    let state = await loadState(stateFile, subscription.inbox);
    while (!shutdown.signal.aborted) {
      state = await wakeOnce(subscription, state, {
        save: (next) => saveState(stateFile, next),
        deliver: (batch) => deliver(command, batch),
      });
      if (watch === null || shutdown.signal.aborted) break;
      await delay(watch * 1000, undefined, { signal: shutdown.signal });
    }
  } catch (error) {
    if (!(shutdown.signal.aborted && error.name === 'AbortError')) throw error;
  } finally {
    process.removeListener('SIGTERM', stop);
    process.removeListener('SIGINT', stop);
    await lock.close();
    await rm(lockPath);
  }
}

main(process.argv.slice(2)).catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
