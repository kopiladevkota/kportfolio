import type { Diagram as D, DiagramNode, DiagramStep } from '../content/types';

const isBranch = (s: DiagramStep): s is { branch: DiagramNode[]; note?: string } => 'branch' in s;

function Node({ node }: { node: DiagramNode }) {
  return (
    <div className="diagram__node">
      <span className="diagram__label">{node.label}</span>
      {node.detail && <span className="diagram__detail">{node.detail}</span>}
    </div>
  );
}

/** A flow diagram drawn from plain steps in the content file. */
export function Diagram({ diagram }: { diagram: D }) {
  return (
    <figure className="diagram-fig">
      <ol className="diagram" aria-label="Diagram steps, in order">
        {diagram.steps.map((step, i) => (
          <li key={i} className={`diagram__step${isBranch(step) ? ' diagram__step--branch' : ''}`}>
            {isBranch(step) ? (
              <div className="diagram__branch">
                {step.note && <span className="diagram__note">{step.note}</span>}
                <ul className="diagram__options">
                  {step.branch.map((n) => (
                    <li key={n.label}>
                      <Node node={n} />
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <Node node={step} />
            )}
          </li>
        ))}
      </ol>
      <figcaption>{diagram.caption}</figcaption>
    </figure>
  );
}
