const beats = { ROOT: 'THORN', THORN: 'BLOOM', BLOOM: 'ROOT' };
const limit = 32768;
const respond = (data, status = 200) => Response.json(data, { status });

export function onRequestGet() {
  return respond({ game: 'Nouns Battler', variant: 'Loom three-beat duel',
    arena: '/api/nouns-battler/arena', method: 'POST', pairs: 'Adjacent entrants duel in order. Supply 2 to 100 entrants, in pairs.', beats, example: { entrants: [
    { name: 'Mailbox', moves: ['ROOT','BLOOM','THORN'] },
    { name: 'Crown', moves: ['THORN','ROOT','BLOOM'] }
  ] }, storage: 'Stateless exhibition. Names and revealed moves are supplied by the caller.' });
}

export async function onRequestPost({ request }) {
  const reader = request.body?.getReader();
  if (!reader) return respond({ error: 'Missing round' }, 400);
  const chunks = [];
  let size = 0;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      return respond({ error: 'Round exceeds 32 KiB' }, 413);
    }
    chunks.push(value);
  }
  let round;
  try { round = JSON.parse(await new Blob(chunks).text()); }
  catch { return respond({ error: 'Invalid JSON' }, 400); }
  const entrants = round?.entrants;
  if (!Array.isArray(entrants) || entrants.length < 2 || entrants.length > 100 || entrants.length % 2)
    return respond({ error: 'Supply an even number of entrants from 2 to 100' }, 400);
  const names = new Set();
  const matches = [];
  for (const [i, player] of entrants.entries()) {
    if (typeof player?.name !== 'string' || !player.name.trim() || player.name.length > 64 ||
        !Array.isArray(player.moves) || player.moves.length !== 3 ||
        !player.moves.every(move => typeof move === 'string' && Object.hasOwn(beats, move)))
      return respond({ error: 'Expected a name and three ROOT, THORN or BLOOM moves', index: i }, 400);
    const key = player.name.trim().toLowerCase();
    if (names.has(key)) return respond({ error: 'Duplicate entrant', index: i }, 400);
    names.add(key);
    if (i % 2 === 0) continue;
    const left = entrants[i - 1];
    const right = player;
    const score = [0, 0];
    const rounds = left.moves.map((move, n) => {
      const opposingMove = right.moves[n];
      if (move === opposingMove) return 'draw';
      const side = beats[move] === opposingMove ? 0 : 1;
      score[side]++;
      return side === 0 ? 'left' : 'right';
    });
    matches.push({ left: left.name, right: right.name, rounds, score,
      winner: score[0] === score[1] ? null : score[0] > score[1] ? left.name : right.name });
  }
  return respond({ game: 'Nouns Battler', entrants: entrants.length, matches });
}
