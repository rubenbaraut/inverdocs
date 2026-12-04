/**
 * Escapa una celda para CSV y neutraliza inyección de fórmulas: si empieza
 * por =, +, -, @, tab o retorno de carro, se antepone un apóstrofo
 * (TECHNICAL_SPEC.md: "CSV (neutralizar fórmulas)").
 */
export function csvCell(value: unknown): string {
  let s = value === null || value === undefined ? '' : String(value);
  if (/^[=+\-@\t\r]/.test(s)) {
    s = `'${s}`;
  }
  if (/[",\n]/.test(s)) {
    s = `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function toCsv(rows: Record<string, unknown>[], columns: string[]): string {
  const header = columns.map(csvCell).join(',');
  const body = rows.map((row) => columns.map((col) => csvCell(row[col])).join(',')).join('\r\n');
  return `${header}\r\n${body}\r\n`;
}
