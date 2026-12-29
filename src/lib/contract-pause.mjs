// Public historical evidence only. Never use a snapshot to authorize an action.
// TzKT and a Tezos mainnet node agreed on the block and each typed %paused
// field. See docs/light-towers.md for the read-only reproduction steps.
export const checkpoint = Object.freeze({
  level: 16454857,
  hash: 'BM3Lm8tp4xMNAYBtTYS9S64stWijemdzvMYnRg2myJjyvkzNLjG',
  timestamp: '2026-12-29T18:37:55Z',
});
const observations = new Map([
  ['KT1X9LUxV5qaPVLr17uzRfxgRWPdGfRMYxQT', { paused: false, operation: null }],
  ['KT1JWNAKyiWVsbfNrHBQuuBDaGRBYqfehwdq', { paused: false, operation: 'ooRSSLTB3VCg7Z6fzi2fJhyA8YVXDV3qtgXKJbycNxVgi823rY6' }],
  ['KT1S3BkgEQsW62vqkuatueUhzcTqkTfb4EXs', { paused: false, operation: 'ooW5wXiNbs35nfAiEmwfBfdauvsSjWYWUCyttj6wxnw9gqKfkZA' }],
  ['KT19DHCY5S9x48npRyAhUCM2SyLWZMNh3yQ1', { paused: false, operation: 'opNY31mKUsWG6oKdvxuFveVeFpMJxytFkvPBQTUPLMDkXQo2AVY' }],
  ['KT1UVn9CDToAbyoxARLPfNtVkvKgzCwuroy3', { paused: false, operation: 'opCmKJxf9LtoLzFaNCC5SqJfv3sBcdvk89cNQx75LmeVJZhmd31' }],
]);

// A replacement contract never inherits its predecessor's state. An absent
// switch, missing address or unobserved contract has no known pause state.
export function contractPause(address) {
  const entry = observations.get(address);
  if (!entry) return { paused: null, pauseObservation: null };
  return {
    paused: entry.paused,
    pauseObservation: {
      ...checkpoint,
      storage: `https://api.tzkt.io/v1/contracts/${address}/storage?level=${checkpoint.level}`,
      operation: entry.operation ? `https://tzkt.io/${entry.operation}` : null,
    },
  };
}
