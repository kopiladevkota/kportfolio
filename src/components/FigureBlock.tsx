import type { DiagramFigure, DiagramNode, DiagramStep, Figure, ImageFigure } from '../content/types';

function isBranch(step: DiagramStep): step is { branch: DiagramNode[]; note?: string } {
  return 'branch' in step;
}

function Node({ node }: { node: DiagramNode }) {
  return (
    <div className="diagram__node">
      <span className="diagram__label">{node.label}</span>
      {node.detail && <span className="diagram__detail">{node.detail}</span>}
    </div>
  );
}

function Diagram({ figure }: { figure: DiagramFigure }) {
  return (
    <ol className="diagram" aria-label="Diagram steps, in order">
      {figure.steps.map((step, i) => (
        <li key={i} className={`diagram__step${isBranch(step) ? ' diagram__step--branch' : ''}`}>
          {isBranch(step) ? (
            <div className="diagram__branch">
              {step.note && <span className="diagram__note">{step.note}</span>}
              <ul className="diagram__options">
                {step.branch.map((node) => (
                  <li key={node.label}>
                    <Node node={node} />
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
  );
}

function Screenshot({ figure }: { figure: ImageFigure }) {
  const small = `${figure.src}-640.webp`;
  const medium = `${figure.src}-1000.webp`;
  const large = `${figure.src}-1400.webp`;
  return (
    <a className="figure__zoom" href={large} target="_blank" rel="noopener">
      <img
        src={medium}
        srcSet={`${small} 640w, ${medium} 1000w, ${large} 1400w`}
        sizes="(min-width: 75rem) 58rem, (min-width: 54rem) calc(100vw - 6rem), 100vw"
        width={figure.width}
        height={figure.height}
        alt={figure.alt}
        loading="lazy"
        decoding="async"
      />
      <span className="visually-hidden">(opens full-size image)</span>
    </a>
  );
}

export function FigureBlock({ figure }: { figure: Figure }) {
  return (
    <figure className={`figure figure--${figure.kind}`}>
      <div className="figure__plate">{figure.kind === 'image' ? <Screenshot figure={figure} /> : <Diagram figure={figure} />}</div>
      <figcaption className="figure__caption">
        <span className="figure__label" />
        {figure.caption}
      </figcaption>
    </figure>
  );
}
