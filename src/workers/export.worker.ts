self.onmessage = (event) => {
  const rows = event.data as Record<string, unknown>[];
  const headers = Object.keys(rows[0] ?? {});
  const csv = [headers.join(','), ...rows.map((row) => headers.map((header) => JSON.stringify(row[header] ?? '')).join(','))].join('\n');
  self.postMessage(csv);
};
