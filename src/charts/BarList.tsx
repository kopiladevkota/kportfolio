import { useState } from 'react';

export interface Bar {
  label: string;
  value: number;
  /** Optional second line under the label. */
  note?: string;
}

interface Props {
  bars: Bar[];
  format?: (v: number) => string;
  color?: string;
  /** Largest value the bars are scaled against; defaults to the largest bar. */
  max?: number;
  label: string;
}

/**
 * Horizontal bar list drawn in HTML, so labels never collide and it reflows
 * on any screen. Bars grow in when the chart scrolls into view.
 */
export function BarList({ bars, format = (v) => String(v), color = 'var(--teal)', max, label }: Props) {
  const top = max ?? Math.max(...bars.map((b) => b.value));
  const [active, setActive] = useState<number | null>(null);
  return (
    <ul className="barlist" aria-label={label}>
      {bars.map((b, i) => (
        <li
          key={b.label}
          className={`barlist__row${active === i ? ' is-active' : ''}`}
          onPointerEnter={() => setActive(i)}
          onPointerLeave={() => setActive(null)}
        >
          <span className="barlist__label">
            {b.label}
            {b.note && <small>{b.note}</small>}
          </span>
          <span className="barlist__track" aria-hidden="true">
            <span className="barlist__fill" style={{ width: `${(b.value / top) * 100}%`, background: color, ['--d' as string]: `${i * 60}ms` }} />
          </span>
          <span className="barlist__value">{format(b.value)}</span>
        </li>
      ))}
    </ul>
  );
}
