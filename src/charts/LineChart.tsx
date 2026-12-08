import { useMemo, useState } from 'react';
import { fmt, useWidth } from './useWidth';

export interface LinePoint {
  x: number;
  y: number;
}

interface Props {
  points: LinePoint[];
  color?: string;
  height?: number;
  /** Formats a y value for the axis and tooltip. */
  format?: (v: number) => string;
  /** Text describing the chart for screen readers. */
  label: string;
  xLabel?: (x: number) => string;
}

/** Area-and-line chart with a hover crosshair and tooltip. */
export function LineChart({ points, color = 'var(--teal)', height = 280, format = fmt, label, xLabel = String }: Props) {
  const [ref, width] = useWidth<HTMLDivElement>(720);
  const [hover, setHover] = useState<number | null>(null);
  const pad = { t: 16, r: 16, b: 30, l: 52 };
  const w = width - pad.l - pad.r;
  const h = height - pad.t - pad.b;

  const { xs, ys, yTicks, path, area } = useMemo(() => {
    const xMin = points[0].x;
    const xMax = points[points.length - 1].x;
    const yMax = Math.max(...points.map((p) => p.y));
    const step = niceStep(yMax / 5);
    const niceMax = Math.ceil(yMax / step) * step;
    const sx = (x: number) => ((x - xMin) / (xMax - xMin || 1)) * w;
    const sy = (y: number) => h - (y / niceMax) * h;
    const xs = points.map((p) => sx(p.x));
    const ys = points.map((p) => sy(p.y));
    const path = xs.map((x, i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${ys[i].toFixed(1)}`).join(' ');
    const area = `${path} L${xs[xs.length - 1].toFixed(1)},${h} L0,${h} Z`;
    const yTicks = Array.from({ length: Math.round(niceMax / step) + 1 }, (_, k) => ({ v: k * step, y: sy(k * step) }));
    return { xs, ys, yTicks, path, area };
  }, [points, w, h]);

  const xTickEvery = width < 520 ? 6 : 3;

  const onMove = (e: React.PointerEvent<SVGRectElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    let best = 0;
    xs.forEach((px, i) => {
      if (Math.abs(px - x) < Math.abs(xs[best] - x)) best = i;
    });
    setHover(best);
  };

  const gid = `g${label.replace(/\W/g, '').slice(0, 12)}`;
  return (
    <div className="chart" ref={ref}>
      <svg width={width} height={height} role="img" aria-label={label}>
        <defs>
          <linearGradient id={gid} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.32" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <g transform={`translate(${pad.l},${pad.t})`}>
          {yTicks.map((t) => (
            <g key={t.v}>
              <line x1={0} x2={w} y1={t.y} y2={t.y} className="chart__grid" />
              <text x={-10} y={t.y} dy="0.32em" textAnchor="end" className="chart__tick">
                {format(t.v)}
              </text>
            </g>
          ))}
          {points.map((p, i) =>
            i % xTickEvery === 0 || i === points.length - 1 ? (
              <text key={p.x} x={xs[i]} y={h + 20} textAnchor="middle" className="chart__tick">
                {xLabel(p.x)}
              </text>
            ) : null,
          )}
          <path d={area} fill={`url(#${gid})`} />
          <path d={path} fill="none" stroke={color} strokeWidth={2.25} strokeLinejoin="round" strokeLinecap="round" />
          {points.map((p, i) => (
            <circle key={p.x} cx={xs[i]} cy={ys[i]} r={hover === i ? 5 : 2.5} fill={hover === i ? color : 'var(--bg)'} stroke={color} strokeWidth={1.5} />
          ))}
          {hover !== null && <line x1={xs[hover]} x2={xs[hover]} y1={0} y2={h} className="chart__cross" />}
          <rect width={w} height={h} fill="transparent" onPointerMove={onMove} onPointerLeave={() => setHover(null)} />
        </g>
      </svg>
      {hover !== null && (
        <div
          className="chart__tip"
          style={{ left: Math.min(Math.max(pad.l + xs[hover], 70), width - 70), top: pad.t + ys[hover] - 12 }}
          aria-hidden="true"
        >
          <strong>{xLabel(points[hover].x)}</strong>
          <span>{format(points[hover].y)}</span>
        </div>
      )}
    </div>
  );
}

/** Round a raw tick step up to 1, 2 or 5 times a power of ten. */
function niceStep(v: number) {
  if (v <= 0) return 1;
  const e = Math.pow(10, Math.floor(Math.log10(v)));
  const f = v / e;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * e;
}
