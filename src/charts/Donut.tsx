import { useState } from 'react';
import { fmt } from './useWidth';

export interface Slice {
  label: string;
  value: number;
  color: string;
}

/** Donut chart with an interactive legend; the centre shows the hovered slice. */
export function Donut({ slices, unit, label }: { slices: Slice[]; unit: string; label: string }) {
  const [active, setActive] = useState<number | null>(null);
  const total = slices.reduce((s, d) => s + d.value, 0);
  const R = 70;
  const C = 2 * Math.PI * R;
  let acc = 0;
  const shown = active === null ? null : slices[active];

  return (
    <div className="donut">
      <svg viewBox="0 0 200 200" role="img" aria-label={label} className="donut__svg">
        <circle cx="100" cy="100" r={R} fill="none" stroke="var(--line)" strokeWidth="26" />
        {slices.map((s, i) => {
          const len = (s.value / total) * C;
          const el = (
            <circle
              key={s.label}
              cx="100"
              cy="100"
              r={R}
              fill="none"
              stroke={s.color}
              strokeWidth={active === i ? 32 : 26}
              strokeDasharray={`${Math.max(len - 2, 0.5)} ${C - Math.max(len - 2, 0.5)}`}
              strokeDashoffset={-acc}
              transform="rotate(-90 100 100)"
              opacity={active === null || active === i ? 1 : 0.35}
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive(null)}
            />
          );
          acc += len;
          return el;
        })}
        <text x="100" y="94" textAnchor="middle" className="donut__value">
          {shown ? `${Math.round((shown.value / total) * 100)}%` : fmt(total)}
        </text>
        <text x="100" y="116" textAnchor="middle" className="donut__label">
          {shown ? shown.label : unit}
        </text>
      </svg>
      <ul className="donut__legend">
        {slices.map((s, i) => (
          <li key={s.label} onPointerEnter={() => setActive(i)} onPointerLeave={() => setActive(null)} className={active === i ? 'is-active' : undefined}>
            <span className="donut__swatch" style={{ background: s.color }} aria-hidden="true" />
            <span>{s.label}</span>
            <span className="donut__num">{fmt(s.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
