import { toCsv } from '../lib/exportCsv';

self.onmessage = (event) => {
  const rows = event.data as Record<string, unknown>[];
  self.postMessage(toCsv(rows));
};
