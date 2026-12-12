import { type MovementType } from '@inverdocs/database';

// 'transfer' y 'mortgage_payment' necesitan campos adicionales (cuenta de
// destino, o split amortización/interés) que este formato CSV plano no
// recoge; permitirlos aquí crearía movimientos inválidos para
// packages/wealth (que exige ese split). Se excluyen del importador; para
// esos tipos se usa el formulario de /app/movements.
const IMPORTABLE_MOVEMENT_TYPES: readonly MovementType[] = ['income', 'expense', 'contribution', 'withdrawal'];

/**
 * Protección frente a "CSV injection" (DECISIONES.md bloque 5): una celda que
 * empiece por =, +, -, @ o tab puede ejecutarse como fórmula al abrir el CSV
 * en Excel/Sheets. Se antepone un apóstrofo, igual que hace Google Sheets al
 * exportar.
 */
export function csvEscapeCell(value: string): string {
  const needsFormulaGuard = /^[=+\-@\t]/.test(value);
  const guarded = needsFormulaGuard ? `'${value}` : value;
  if (/[",\n]/.test(guarded)) {
    return `"${guarded.replace(/"/g, '""')}"`;
  }
  return guarded;
}

export function movementsToCsv(rows: readonly { date: string; type: string; amountCents: number; category: string | null; note: string | null }[]): string {
  const header = ['date', 'type', 'amount_eur', 'category', 'note'];
  const lines = [header.join(',')];
  for (const r of rows) {
    const cells = [r.date, r.type, (r.amountCents / 100).toFixed(2), r.category ?? '', r.note ?? ''];
    lines.push(cells.map(csvEscapeCell).join(','));
  }
  return lines.join('\n');
}

export interface ParsedMovementRow {
  date: string;
  type: MovementType;
  amountCents: number;
  category: string | null;
  note: string | null;
  importHash: string;
}

export interface ParseCsvError {
  row: number; // 1-indexed, contando la cabecera como fila 1
  message: string;
}

/** Parser CSV mínimo: sin comillas multilínea ni separadores alternativos (formato propio, el que genera `movementsToCsv`). */
function splitCsvLine(line: string): string[] {
  const cells: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        current += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        current += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      cells.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  cells.push(current);
  return cells.map((c) => (c.startsWith("'") && /^'[=+\-@\t]/.test(c) ? c.slice(1) : c));
}

/** `^\d{4}-\d{2}-\d{2}$` solo valida la forma; esto valida que sea una fecha real (rechaza 2026-02-30). */
function isValidIsoDate(date: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) return false;
  const [, yearStr, monthStr, dayStr] = match;
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  const asDate = new Date(Date.UTC(year, month - 1, day));
  return asDate.getUTCFullYear() === year && asDate.getUTCMonth() === month - 1 && asDate.getUTCDate() === day;
}

async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Valida fila a fila (errores por fila, no aborta el CSV entero) y calcula el
 * hash de idempotencia de cada fila válida, derivado de TODO su contenido más
 * el `userId`: reimportar el mismo archivo para el mismo usuario produce los
 * mismos hashes, así que el llamador puede omitir las filas ya existentes sin
 * duplicarlas.
 */
export async function parseMovementsCsv(csv: string, userId: string): Promise<{ rows: ParsedMovementRow[]; errors: ParseCsvError[] }> {
  const lines = csv.split(/\r\n|\n/).filter((l) => l.length > 0);
  const rows: ParsedMovementRow[] = [];
  const errors: ParseCsvError[] = [];
  if (lines.length === 0) return { rows, errors: [{ row: 1, message: 'archivo vacío' }] };

  const header = splitCsvLine(lines[0]).map((h) => h.trim().toLowerCase());
  const idx = (name: string) => header.indexOf(name);
  const dateIdx = idx('date');
  const typeIdx = idx('type');
  const amountIdx = idx('amount_eur');
  const categoryIdx = idx('category');
  const noteIdx = idx('note');
  if (dateIdx === -1 || typeIdx === -1 || amountIdx === -1) {
    return { rows, errors: [{ row: 1, message: 'cabecera inválida: se esperan al menos date, type, amount_eur' }] };
  }

  for (let i = 1; i < lines.length; i++) {
    const rowNumber = i + 1;
    const cells = splitCsvLine(lines[i]);
    const date = cells[dateIdx]?.trim() ?? '';
    const type = cells[typeIdx]?.trim() as MovementType;
    const amountRaw = cells[amountIdx]?.trim() ?? '';
    const category = categoryIdx >= 0 ? (cells[categoryIdx]?.trim() ?? '') : '';
    const note = noteIdx >= 0 ? (cells[noteIdx]?.trim() ?? '') : '';

    if (!isValidIsoDate(date)) {
      errors.push({ row: rowNumber, message: `fecha inválida: "${date}"` });
      continue;
    }
    if (!IMPORTABLE_MOVEMENT_TYPES.includes(type)) {
      errors.push({ row: rowNumber, message: `tipo de movimiento no importable por CSV: "${type}" (solo income/expense/contribution/withdrawal)` });
      continue;
    }
    const amountEuros = Number(amountRaw);
    if (!Number.isFinite(amountEuros) || amountEuros < 0) {
      errors.push({ row: rowNumber, message: `importe inválido: "${amountRaw}"` });
      continue;
    }
    const amountCents = Math.round(amountEuros * 100);
    const importHash = await sha256Hex(`${userId}|${date}|${type}|${amountCents}|${category}|${note}`);
    rows.push({ date, type, amountCents, category: category || null, note: note || null, importHash });
  }

  return { rows, errors };
}
