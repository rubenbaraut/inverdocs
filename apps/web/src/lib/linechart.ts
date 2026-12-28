// Gráfica de línea sin librería externa (mismo enfoque que donut.ts): un
// <path> SVG construido a partir de los puntos, server-rendered, sin JS en
// el cliente. Pensada para series de patrimonio en el tiempo (histórico).
export interface LineChartPoint {
  date: string; // 'YYYY-MM-DD'
  valueCents: number;
}

export interface EstimatedPoint {
  valueCents: number; // valoración orientativa "de hoy" (p.ej. con estimatedValueCents de un inmueble)
  color?: string;
}

export function renderLineChart(
  points: readonly LineChartPoint[],
  opts: { color?: string; width?: number; height?: number; estimatedPoint?: EstimatedPoint } = {},
): string {
  const width = opts.width ?? 480;
  const height = opts.height ?? 120;
  const color = opts.color ?? '#1a5276';
  const estimatedColor = opts.estimatedPoint?.color ?? '#d97706';
  const padding = 8;

  if (points.length === 0) {
    return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Sin datos"></svg>`;
  }

  if (points.length === 1) {
    const cy = height / 2;
    return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Evolución">
      <circle cx="${width / 2}" cy="${cy}" r="3" fill="${color}" />
    </svg>`;
  }

  // El valor estimado entra en la escala (min/max) para que, si es muy
  // distinto del real, la gráfica se reajuste y siga siendo legible.
  const values = [...points.map((p) => p.valueCents), ...(opts.estimatedPoint ? [opts.estimatedPoint.valueCents] : [])];
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const stepX = (width - padding * 2) / (points.length - 1);
  const floorY = height - padding;

  const coords = points.map((p, i) => ({
    x: padding + i * stepX,
    y: padding + (1 - (p.valueCents - min) / range) * (height - padding * 2),
  }));

  const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${floorY} L${coords[0].x.toFixed(1)},${floorY} Z`;
  const last = coords[coords.length - 1];

  // El punto estimado se dibuja como una bifurcación punteada al final de la
  // línea real: mismo eje X que el último punto real (es "hoy"), pero en la
  // Y que le correspondería con la valoración orientativa — nunca se inventa
  // un histórico de estimaciones, solo se marca dónde estaría hoy.
  let estimatedMarkup = '';
  if (opts.estimatedPoint) {
    const ey = padding + (1 - (opts.estimatedPoint.valueCents - min) / range) * (height - padding * 2);
    estimatedMarkup = `
    <line x1="${last.x.toFixed(1)}" y1="${last.y.toFixed(1)}" x2="${last.x.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${estimatedColor}" stroke-width="2" stroke-dasharray="3,3" stroke-linecap="round" vector-effect="non-scaling-stroke" />
    <circle cx="${last.x.toFixed(1)}" cy="${ey.toFixed(1)}" r="3.5" fill="${estimatedColor}" stroke="white" stroke-width="1" />`;
  }

  return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Evolución" preserveAspectRatio="none">
    <path d="${areaPath}" fill="${color}" fill-opacity="0.12" stroke="none" />
    <path d="${linePath}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke" />
    <circle cx="${last.x.toFixed(1)}" cy="${last.y.toFixed(1)}" r="3" fill="${color}" />${estimatedMarkup}
  </svg>`;
}
