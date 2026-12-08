import type { Project } from '../content/types';

interface Stage {
  stage: string;
  detail: string;
  project: string;
}

/**
 * Figure 1: the stages of the work, drawn as points with a smooth curve
 * fitted through them. Each point links to the project that shows it.
 * The curve draws itself once on load (skipped for reduced motion).
 */

// Vertical offsets (px, within an 80px band) give the curve its shape.
const OFFSETS = [52, 30, 44, 22, 34];
const BAND = 80;

function curvePath(points: Array<[number, number]>): string {
  // Catmull-Rom spline through the points, converted to cubic Béziers.
  if (points.length < 2) return '';
  const p = [points[0], ...points, points[points.length - 1]];
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < p.length - 2; i++) {
    const [x0, y0] = p[i - 1];
    const [x1, y1] = p[i];
    const [x2, y2] = p[i + 1];
    const [x3, y3] = p[i + 2];
    const c1x = x1 + (x2 - x0) / 6;
    const c1y = y1 + (y2 - y0) / 6;
    const c2x = x2 - (x3 - x1) / 6;
    const c2y = y2 - (y3 - y1) / 6;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${x2} ${y2}`;
  }
  return d;
}

export function WorkflowFigure({ stages, projects }: { stages: Stage[]; projects: Project[] }) {
  const n = stages.length;
  const xs = stages.map((_, i) => ((i + 0.5) / n) * 1000);
  const points: Array<[number, number]> = stages.map((_, i) => [Math.round(xs[i]), OFFSETS[i % OFFSETS.length]]);
  // Extend the curve a little beyond the first and last points.
  const lead: [number, number] = [0, points[0][1] + 10];
  const tail: [number, number] = [1000, points[n - 1][1] - 8];
  const d = curvePath([lead, ...points, tail]);

  return (
    <figure className="workflow figure--hero">
      <div className="workflow__plot">
        <svg className="workflow__curve" viewBox={`0 0 1000 ${BAND}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <line className="workflow__axis" x1="0" y1={BAND - 1} x2="1000" y2={BAND - 1} />
          <path className="workflow__path" d={d} pathLength={1} />
        </svg>
        <ol className="workflow__stages">
          {stages.map((s, i) => {
            const project = projects.find((p) => p.id === s.project);
            return (
              <li
                key={s.stage}
                className="workflow__stage"
                style={{ ['--y' as string]: `${OFFSETS[i % OFFSETS.length]}px`, ['--i' as string]: i }}
              >
                <a href={project ? `#work-${project.id}` : '#projects'} className="workflow__link">
                  <span className="workflow__point" aria-hidden="true" />
                  <span className="workflow__name">{s.stage}</span>
                  <span className="workflow__detail">{s.detail}</span>
                  {project && <span className="workflow__project">{project.title}</span>}
                </a>
              </li>
            );
          })}
        </ol>
      </div>
      <figcaption className="figure__caption figure__caption--on-ink">
        <span className="figure__label" />
        Where my projects sit, from raw data to explanation. Select a stage to jump to the project that shows it best.
      </figcaption>
    </figure>
  );
}
