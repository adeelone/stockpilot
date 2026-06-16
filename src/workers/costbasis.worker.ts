import { aggregatePositions } from '../engine/costBasis';

self.onmessage = (event) => {
  const { lots, quotes } = event.data;
  self.postMessage(aggregatePositions(lots, quotes));
};
