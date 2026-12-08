import { useState } from 'react';
import { useWidth } from './useWidth';

export interface Column {
  key: string;
  label: string;
  value: number;
}

interface Props {
  columns: Column[];
  height?: number;
  color?: string;
  label: string;
  unit: string;
}

/** Column chart with hover values; used for commits per month. */
export function ColumnChart({ columns, height = 200, color = 'var(--teal)', label, unit }: Props) {
  const [ref, width] = useWidth<HTMLDivElement>(720);
  const [hover, setHover] = useState<number | null>(null);
  const pad = { t: 14, r: 6, b: 26, l: 34 };
  const w = width - pad.l - pad.r;
  const h = height - pad.t - pad.b;
  const max = Math.max(...columns.map((c) => c.value));
  const top = Math.ceil(max / 20) * 20;
  const step = w / columns.length;
  const bw = Math.max(3, step * 0.62);
  const ticks = [0, top / 2, top];
  const labelEvery = width < 560 ? 6 : 3;

  return (
    <div className="chart" ref={ref}>
      <svg width={width} height={height} role="img" aria-label={label}>
        <g transform={`translate(${pad.l},${pad.t})`}>
          {ticks.map((t) => {
            const y = h - (t / top) * h;
            return (
              <g key={t}>
                <line x1={0} x2={w} y1={y} y2={y} className="chart__grid" />
                <text x={-8} y={y} dy="0.32em" textAnchor="end" className="chart__tick">
                  {t}
                </text>
              </g>
            );
          })}
          {columns.map((c, i) => {
            const bh = (c.value / top) * h;
            const x = i * step + (step - bw) / 2;
            return (
              <g key={c.key} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}>
                <rect x={i * step} y={0} width={step} height={h} fill="transparent" />
                <rect
                  x={x}
                  y={h - bh}
                  width={bw}
                  height={Math.max(bh, c.value ? 2 : 0)}
                  rx={Math.min(3, bw / 2)}
                  fill={hover === i ? 'var(--gold)' : color}
                  opacity={hover === null || hover === i ? 1 : 0.55}
                />
                {i % labelEvery === 0 && (
                  <text x={i * step + step / 2} y={h + 18} textAnchor="middle" className="chart__tick">
                    {c.label}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </svg>
      {hover !== null && (
        <div
          className="chart__tip"
          style={{ left: Math.min(Math.max(pad.l + hover * step + step / 2, 64), width - 64), top: pad.t + h - (columns[hover].value / top) * h - 12 }}
          aria-hidden="true"
        >
          <strong>{columns[hover].key}</strong>
          <span>
            {columns[hover].value} {unit}
          </span>
        </div>
      )}
    </div>
  );
}
