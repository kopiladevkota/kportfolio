import type { ReactNode } from 'react';

export interface TimelineItem {
  key: string;
  period: string;
  title: ReactNode;
  subtitle?: ReactNode;
  body?: ReactNode;
}

/** A dated list drawn on a vertical rule. Used by Experience and Education. */
export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li key={item.key} className="timeline__item">
          <p className="timeline__period">{item.period}</p>
          <div className="timeline__content">
            <h3 className="timeline__title">{item.title}</h3>
            {item.subtitle && <p className="timeline__subtitle">{item.subtitle}</p>}
            {item.body}
          </div>
        </li>
      ))}
    </ol>
  );
}
