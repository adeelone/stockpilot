import type { Activity, Fill, Order, PositionLot } from '../types/trading';

export interface ExportPayload {
  orders: Order[];
  fills: Fill[];
  lots: PositionLot[];
  activity: Activity[];
}

export function exportRows(payload: ExportPayload) {
  return [
    ...payload.orders.map((order) => ({ kind: 'order', ...order })),
    ...payload.fills.map((fill) => ({ kind: 'fill', ...fill })),
    ...payload.lots.map((lot) => ({ kind: 'lot', ...lot })),
    ...payload.activity.map((item) => ({ kind: 'activity', ...item }))
  ];
}

export function toCsv(rows: Record<string, unknown>[]) {
  const headers = [...new Set(rows.flatMap((row) => Object.keys(row)))];
  return [
    headers.join(','),
    ...rows.map((row) => headers.map((header) => csvCell(row[header])).join(','))
  ].join('\n');
}

function csvCell(value: unknown) {
  if (value === undefined || value === null) return '';
  return JSON.stringify(String(value));
}
