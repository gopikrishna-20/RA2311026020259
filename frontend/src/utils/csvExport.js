/**
 * Download notifications as CSV (client-side).
 * @param {Array<Record<string, unknown>>} rows
 * @param {string} [filename]
 */
export function downloadNotificationsCsv(rows, filename = 'campus-notifications.csv') {
  if (!rows.length) return;

  const headers = ['id', 'type', 'title', 'message', 'createdAt', 'read'];
  const escape = (val) => {
    const s = String(val ?? '');
    if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };

  const lines = [
    headers.join(','),
    ...rows.map((row) =>
      headers.map((h) => escape(row[h])).join(','),
    ),
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
