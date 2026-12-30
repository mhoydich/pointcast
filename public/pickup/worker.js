// Pickup: the pickle, thinking, where it can't slow you down.
import { pickle } from './pickle.js';
self.onmessage = ({ data }) => {
  const g = pickle(data, { turns: 250, easy: true });
  self.postMessage({ steps: g?.over ? g.steps : null, trail: g?.trail?.map(([x, y]) => [Math.round(x * 10) / 10, Math.round(y * 10) / 10]) });
};
