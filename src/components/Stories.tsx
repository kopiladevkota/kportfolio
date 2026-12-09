import { useId, useState } from 'react';
import { BarList } from '../charts/BarList';
import { LineChart } from '../charts/LineChart';
import { fmt } from '../charts/useWidth';
import automl from '../data/automl.json';
import olympics from '../data/olympics.json';
import recommender from '../data/recommender_demo.json';

/*
 * Interactive analyses built from the data in the projects themselves:
 * - olympics.json: computed from the Olympics project's athlete_events.csv,
 *   with its own preprocessing (Summer Games, duplicates removed).
 * - automl.json: AutoML Agent's exported metrics and feature importance.
 * - recommender_demo.json: the Movie Recommender pipeline re-run on TMDB 5000.
 */

type Metric = 'nations' | 'athletes' | 'events' | 'womenPct';
const metrics: { key: Metric; label: string; color: string; fmt: (v: number) => string }[] = [
  { key: 'nations', label: 'Nations', color: 'var(--teal)', fmt },
  { key: 'athletes', label: 'Athletes', color: 'var(--sky)', fmt },
  { key: 'events', label: 'Events', color: 'var(--violet)', fmt },
  { key: 'womenPct', label: 'Women (%)', color: 'var(--rose)', fmt: (v) => `${Math.round(v)}%` },
];

export function OlympicsStory() {
  const [m, setM] = useState<Metric>('nations');
  const meta = metrics.find((x) => x.key === m)!;
  const rows = olympics.overTime;
  const first = rows[0];
  const last = rows[rows.length - 1];
  return (
    <div className="story">
      <div className="story__head">
        <div>
          <h3 className="story__title">120 years of the Summer Olympics</h3>
          <p className="story__sub">
            From {first.nations} nations in {first.Year} to {last.nations} in {last.Year}; women went from {first.womenPct}% of athletes to {last.womenPct}%.
          </p>
        </div>
        <div className="seg" role="group" aria-label="Metric">
          {metrics.map((x) => (
            <button key={x.key} type="button" aria-pressed={m === x.key} onClick={() => setM(x.key)}>
              {x.label}
            </button>
          ))}
        </div>
      </div>
      <LineChart
        points={rows.map((r) => ({ x: r.Year, y: r[m] as number }))}
        color={meta.color}
        format={meta.fmt}
        label={`${meta.label} at each Summer Olympics, 1896 to 2016`}
      />
      <p className="story__source">
        Source: athlete_events.csv in my Olympics Analysis project, {fmt(olympics.rowsRaw)} rows, Summer Games only, duplicates removed.
      </p>
    </div>
  );
}

export function MedalStory() {
  const rows = olympics.medalTop10;
  const max = Math.max(...rows.map((r) => r.total));
  return (
    <div className="story">
      <h3 className="story__title">All-time Summer medal table</h3>
      <p className="story__sub">Team events counted once per team, as in the dashboard. Hover a row for the split.</p>
      <ul className="stacked" aria-label="Gold, silver and bronze medals for the ten most successful countries">
        {rows.map((r) => (
          <li key={r.region} className="stacked__row">
            <span className="stacked__label">{r.region}</span>
            <span className="stacked__track" title={`${r.Gold} gold, ${r.Silver} silver, ${r.Bronze} bronze`}>
              <span className="stacked__seg stacked__seg--gold" style={{ width: `${(r.Gold / max) * 100}%` }} />
              <span className="stacked__seg stacked__seg--silver" style={{ width: `${(r.Silver / max) * 100}%` }} />
              <span className="stacked__seg stacked__seg--bronze" style={{ width: `${(r.Bronze / max) * 100}%` }} />
            </span>
            <span className="stacked__value">{fmt(r.total)}</span>
            <span className="visually-hidden">
              {r.Gold} gold, {r.Silver} silver, {r.Bronze} bronze
            </span>
          </li>
        ))}
      </ul>
      <p className="story__legend" aria-hidden="true">
        <span className="dot dot--gold" /> Gold <span className="dot dot--silver" /> Silver <span className="dot dot--bronze" /> Bronze
      </p>
    </div>
  );
}

export function AutomlStory() {
  const m = Object.fromEntries(automl.bankMetrics.map((r) => [r.metric, r.value]));
  const pct = (v: number) => `${(v * 100).toFixed(1)}%`;
  return (
    <div className="story">
      <h3 className="story__title">What drives a term-deposit sign-up?</h3>
      <p className="story__sub">
        AutoML Agent’s model for the bank-marketing dataset. Call duration carries over a third of the model’s importance.
      </p>
      <ul className="kpis">
        <li>
          <strong>{pct(m.accuracy)}</strong>
          <span>accuracy</span>
        </li>
        <li>
          <strong>{pct(m.precision)}</strong>
          <span>precision</span>
        </li>
        <li>
          <strong>{pct(m.recall)}</strong>
          <span>recall</span>
        </li>
        <li>
          <strong>{pct(m.f1_score)}</strong>
          <span>F1 score</span>
        </li>
      </ul>
      <BarList
        label="Feature importance of the bank-marketing model"
        bars={automl.bankImportance.map((r) => ({ label: r.feature, value: r.importance }))}
        format={(v) => `${(v * 100).toFixed(1)}%`}
        color="linear-gradient(90deg, var(--teal), var(--sky))"
      />
      <p className="story__source">Source: AutoML Agent’s exported metrics and feature-importance files for this model, test split.</p>
    </div>
  );
}

export function RecommenderStory() {
  const films = recommender.demo;
  const [i, setI] = useState(1);
  const id = useId();
  const film = films[i];
  return (
    <div className="story">
      <h3 className="story__title">Try the recommender</h3>
      <p className="story__sub">
        Pick a film. The five closest of {fmt(recommender.films)} films by cosine similarity of their tags, from the same pipeline as the project.
      </p>
      <label className="select" htmlFor={id}>
        <span>Because you watched</span>
        <select id={id} value={i} onChange={(e) => setI(Number(e.target.value))}>
          {films.map((f, k) => (
            <option key={f.title} value={k}>
              {f.title} ({f.year})
            </option>
          ))}
        </select>
      </label>
      <BarList
        label={`Films most similar to ${film.title}`}
        bars={film.recs.map((r) => ({ label: r.title, note: r.year, value: r.score }))}
        format={(v) => v.toFixed(2)}
        max={0.5}
        color="linear-gradient(90deg, var(--gold), var(--gold-lo))"
      />
      <p className="story__source">Score is cosine similarity (0 to 1) between bag-of-words tag vectors: overview, genres, keywords, top cast and director.</p>
    </div>
  );
}
