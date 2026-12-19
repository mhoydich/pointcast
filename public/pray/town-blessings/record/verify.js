// Read-only comparison. The receipts cannot choose a network or a different
// transaction. Each link is pinned to its original block and transaction ID.
import { checkStamp, readReceipt } from '/chain/apps/notary.js';
import { readCollection, verifyFile } from '/chain/apps/collection-proof.js';

const api = 'https://pointcast-devnet.mhoydich.workers.dev';
const genesis = 'a720735b473383057ee11e885b2d32e1565470612364f13c0265c1a1c66f4280';
const button = document.querySelector('#check');
const status = document.querySelector('#status');
const rows = [...document.querySelectorAll('article')];

async function get(url) {
  const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(18000) });
  if (!response.ok) throw Error('Read failed');
  return response;
}

async function check(row) {
  const file = row.querySelector('.file').href;
  const receipt = row.querySelector('.receipt').href;
  const [data, raw] = await Promise.all([
    get(file).then(r => r.arrayBuffer()), get(receipt).then(r => r.text()),
  ]);
  const ref = readReceipt(raw);
  if (ref.api !== api || ref.genesis !== genesis || ref.chainId !== 'pointcast-devnet-2' ||
      ref.height !== Number(row.dataset.height) || ref.txHash !== row.dataset.tx ||
      !(await verifyFile(data, ref))) return 'File or receipt differs';

  const result = await checkStamp({ api, genesis, ref, sha256: ref.sha256 });
  if (result.verdict !== 'STAMPED' || result.newest) return 'Block unconfirmed';
  const link = result.report.steps.find(step => step.id === 'link');
  const hash = link?.groups.find(g => g.collapsed === false && /^[a-f0-9]{64}$/.test(g.hash))?.hash;
  const fields = ['sha256','bytes','height','txHash','bodyHash','sender','name','note','timeMs'];
  if (!hash || ref.blockHash !== hash || fields.some(k => result.stamp?.[k] !== ref[k])) {
    return 'Receipt differs';
  }

  if (ref.height === 19265) {
    const { items } = await readCollection(data, ref.sha256);
    if (items.length !== 8) return 'Edition changed';
    for (const item of items) {
      if (item.note?.path !== 'note/' + item.id + '.png') return 'Note path differs';
      const checked = await Promise.all([item, item.note].map(async image => {
        const response = await get(new URL(image.path, file));
        return verifyFile(await response.arrayBuffer(), image);
      }));
      if (!checked.every(Boolean)) return 'Image differs';
    }
  }
  return '';
}

button.hidden = false;
button.addEventListener('click', async () => {
  button.disabled = true;
  let count = 0;
  for (const row of rows) row.querySelector('small').textContent = '';
  for (const [i, row] of rows.entries()) {
    const label = row.querySelector('small');
    status.textContent = 'Checking ' + (i + 1) + ' of 6' + (i === 4 ? ' and 16 images…' : '…');
    let failure;
    try { failure = await check(row); }
    catch { failure = 'Could not verify'; }
    label.className = failure ? 'warn' : '';
    label.textContent = failure || (i === 4 ? 'Verified · 16 PNGs' : 'Verified');
    if (!failure) count++;
  }
  status.textContent = count === 6 ? 'All six records and 16 images match.' :
    count + ' of 6 verified. Check the flagged rows. The devnet can reset or go offline.';
  button.disabled = false;
  button.textContent = 'Check again';
});
