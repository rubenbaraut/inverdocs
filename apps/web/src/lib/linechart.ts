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
  opts: {
    color?: string;
    width?: number;
    height?: number;
    estimatedPoint?: EstimatedPoint;
    // Ejes con valores (máximo/mínimo en Y, primera/última fecha en X):
    // formatValue formatea los céntimos a texto (p.ej. a euros); sin ella se
    // usan solo las fechas.
    showAxes?: boolean;
    formatValue?: (cents: number) => string;
  } = {},
): string {
  const width = opts.width ?? 480;
  const height = opts.height ?? 120;
  const color = opts.color ?? '#1a5276';
  const estimatedColor = opts.estimatedPoint?.color ?? '#d97706';
  const showAxes = opts.showAxes ?? false;
  const formatValue = opts.formatValue ?? ((c: number) => String(Math.round(c / 100)));

  // Con ejes, más margen a la izquierda (texto del valor) y abajo (fechas).
  const padTop = 8;
  const padRight = 8;
  const padLeft = showAxes ? 44 : 8;
  const padBottom = showAxes ? 16 : 8;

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
  const plotWidth = width - padLeft - padRight;
  const plotHeight = height - padTop - padBottom;
  const stepX = plotWidth / (points.length - 1);
  const floorY = height - padBottom;

  const coords = points.map((p, i) => ({
    x: padLeft + i * stepX,
    y: padTop + (1 - (p.valueCents - min) / range) * plotHeight,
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
    const ey = padTop + (1 - (opts.estimatedPoint.valueCents - min) / range) * plotHeight;
    estimatedMarkup = `
    <line x1="${last.x.toFixed(1)}" y1="${last.y.toFixed(1)}" x2="${last.x.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${estimatedColor}" stroke-width="2" stroke-dasharray="3,3" stroke-linecap="round" vector-effect="non-scaling-stroke" />
    <circle cx="${last.x.toFixed(1)}" cy="${ey.toFixed(1)}" r="3.5" fill="${estimatedColor}" stroke="white" stroke-width="1" />`;
  }

  let axesMarkup = '';
  if (showAxes) {
    const firstDate = points[0].date;
    const lastDate = points[points.length - 1].date;
    axesMarkup = `
    <line x1="${padLeft}" y1="${padTop}" x2="${padLeft}" y2="${floorY}" stroke="#e5e7eb" stroke-width="1" vector-effect="non-scaling-stroke" />
    <line x1="${padLeft}" y1="${floorY}" x2="${width - padRight}" y2="${floorY}" stroke="#e5e7eb" stroke-width="1" vector-effect="non-scaling-stroke" />
    <text x="${padLeft - 4}" y="${padTop + 8}" text-anchor="end" font-size="9" fill="#9ca3af">${formatValue(max)}</text>
    <text x="${padLeft - 4}" y="${floorY}" text-anchor="end" font-size="9" fill="#9ca3af">${formatValue(min)}</text>
    <text x="${padLeft}" y="${height - 2}" text-anchor="start" font-size="9" fill="#9ca3af">${firstDate}</text>
    <text x="${width - padRight}" y="${height - 2}" text-anchor="end" font-size="9" fill="#9ca3af">${lastDate}</text>`;
  }

  return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Evolución" preserveAspectRatio="none">
    <path d="${areaPath}" fill="${color}" fill-opacity="0.12" stroke="none" />
    <path d="${linePath}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke" />
    <circle cx="${last.x.toFixed(1)}" cy="${last.y.toFixed(1)}" r="3" fill="${color}" />${estimatedMarkup}${axesMarkup}
  </svg>`;
}
