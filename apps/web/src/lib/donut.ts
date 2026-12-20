// Gráfica de donut sin librería externa (no hay React en este stack): un
// anillo SVG construido apilando <circle> con stroke-dasharray, la técnica
// estándar para donuts sin arcos ni canvas. Server-rendered, sin JS en el
// cliente.
export interface DonutSegment {
  label: string;
  valueCents: number;
  color: string;
}

export function renderDonutChart(segments: readonly DonutSegment[], size = 160, strokeWidth = 24): string {
  const total = segments.reduce((sum, s) => sum + s.valueCents, 0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  if (total <= 0 || segments.length === 0) {
    return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Sin datos">
      <circle cx="${center}" cy="${center}" r="${radius}" fill="none" stroke="#E5E3DB" stroke-width="${strokeWidth}" />
    </svg>`;
  }

  let offset = 0;
  const circles = segments
    .filter((s) => s.valueCents > 0)
    .map((s) => {
      const fraction = s.valueCents / total;
      const length = fraction * circumference;
      const dasharray = `${length} ${circumference - length}`;
      const dashoffset = -offset;
      offset += length;
      return `<circle cx="${center}" cy="${center}" r="${radius}" fill="none" stroke="${s.color}" stroke-width="${strokeWidth}" stroke-dasharray="${dasharray}" stroke-dashoffset="${dashoffset}" transform="rotate(-90 ${center} ${center})"><title>${escapeXml(s.label)}</title></circle>`;
    })
    .join('');

  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Distribución">${circles}</svg>`;
}

function escapeXml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export const CHART_COLORS = ['#12372A', '#2E6F40', '#5A8F5E', '#8BB88E', '#B9D6B7', '#DCE8D5', '#8A8577', '#B5B0A0', '#D8D4C4'];

// Paleta del panell de patrimoni (Invertools): escala de blaus/grisos que el
// propietari ha demanat explícitament mantenir en aquesta eina.
export const CHART_COLORS_ASSETS = [
  '#1a5276',
  '#2874a6',
  '#3498db',
  '#5dade2',
  '#85c1e9',
  '#aed6f1',
  '#d4e6f1',
  '#566573',
  '#7f8c8d',
  '#95a5a6',
  '#b2babb',
  '#d5d8dc',
];

export const CHART_COLORS_LIABILITIES = ['#1a5276', '#2874a6', '#3498db', '#5dade2', '#85c1e9'];
