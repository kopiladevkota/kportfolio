import type { CoverArt as Art } from '../content/types';

/**
 * Drawn covers for projects that have no screenshot, built from the
 * project's own idea rather than stock imagery.
 */
export function CoverArt({ art, title }: { art: Art; title: string }) {
  return (
    <svg className="cover-art" viewBox="0 0 480 300" role="img" aria-label={`Illustration for ${title}`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`ca-${art}`} cx="70%" cy="20%" r="90%">
          <stop offset="0%" stopColor="#1b2b4d" />
          <stop offset="100%" stopColor="#0a1122" />
        </radialGradient>
      </defs>
      <rect width="480" height="300" fill={`url(#ca-${art})`} />
      {art === 'recommender' && <Recommender />}
      {art === 'api' && <Api />}
      {art === 'terminal' && <Terminal />}
      {art === 'notebook' && <Notebook />}
    </svg>
  );
}

/** A similarity matrix heatmap with one film's top-5 row highlighted. */
function Recommender() {
  const n = 12;
  const cells = [];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const v = r === c ? 1 : Math.abs(Math.sin((r + 1) * (c + 2) * 0.7)) * (1 - Math.abs(r - c) / n);
      cells.push(<rect key={`${r}-${c}`} x={40 + c * 16} y={46 + r * 16} width={14} height={14} rx={2} fill="#2dd4bf" opacity={0.08 + v * 0.8} />);
    }
  }
  return (
    <g>
      {cells}
      <rect x={38} y={124} width={196} height={18} rx={4} fill="none" stroke="#f2b84b" strokeWidth={2} />
      <text x={40} y={34} className="ca-label">
        cosine similarity, 4,806 films
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(270, ${62 + i * 40})`}>
          <rect width={170} height={28} rx={6} fill="#142039" stroke="rgba(148,163,184,.25)" />
          <rect x={10} y={10} width={[120, 104, 92, 80, 70][i]} height={8} rx={4} fill={i === 0 ? '#f2b84b' : '#2dd4bf'} opacity={0.9 - i * 0.12} />
        </g>
      ))}
      <text x={270} y={44} className="ca-label">
        top 5 matches
      </text>
    </g>
  );
}

/** Endpoints feeding a service box, with a JSON response card. */
function Api() {
  const routes = ['GET  /products', 'POST /offers', 'GET  /insights/trending', 'POST /events'];
  return (
    <g>
      {routes.map((r, i) => (
        <g key={r} transform={`translate(36, ${58 + i * 46})`}>
          <rect width={190} height={30} rx={7} fill="#142039" stroke="rgba(148,163,184,.25)" />
          <circle cx={16} cy={15} r={5} fill={i % 2 ? '#f2b84b' : '#2dd4bf'} />
          <text x={30} y={20} className="ca-mono">
            {r}
          </text>
          <path d={`M190 15 C 230 15, 230 ${15 + (1.5 - i) * 46}, 262 ${15 + (1.5 - i) * 46}`} stroke="#2dd4bf" strokeOpacity={0.5} fill="none" />
        </g>
      ))}
      <rect x={262} y={110} width={180} height={98} rx={12} fill="#0f182d" stroke="#2dd4bf" strokeOpacity={0.6} />
      <text x={280} y={138} className="ca-title">
        FastAPI
      </text>
      <text x={280} y={162} className="ca-mono">
        {'{ "unit": "imperial",'}
      </text>
      <text x={280} y={182} className="ca-mono">
        {'  "trending": [ … ] }'}
      </text>
    </g>
  );
}

/** A terminal running a resource monitor with live bars. */
function Terminal() {
  const rows = [
    ['CPU', 62, '#2dd4bf'],
    ['RAM', 78, '#f2b84b'],
    ['DISK', 41, '#a78bfa'],
  ] as const;
  return (
    <g>
      <rect x={40} y={40} width={400} height={220} rx={12} fill="#0b1222" stroke="rgba(148,163,184,.25)" />
      <circle cx={62} cy={60} r={5} fill="#fb7185" />
      <circle cx={80} cy={60} r={5} fill="#f2b84b" />
      <circle cx={98} cy={60} r={5} fill="#2dd4bf" />
      <text x={62} y={98} className="ca-mono">
        $ python -m system_info_reporter.main
      </text>
      {rows.map(([k, v, c], i) => (
        <g key={k} transform={`translate(62, ${128 + i * 36})`}>
          <text y={12} className="ca-mono">
            {k}
          </text>
          <rect x={56} y={2} width={280} height={12} rx={6} fill="rgba(148,163,184,.15)" />
          <rect x={56} y={2} width={(280 * v) / 100} height={12} rx={6} fill={c} />
        </g>
      ))}
      <text x={62} y={246} className="ca-mono ca-dim">
        alert threshold 85%
      </text>
    </g>
  );
}

/** Notebook cells with a scatter plot and a fitted line. */
function Notebook() {
  const pts = Array.from({ length: 26 }, (_, i) => {
    const x = 20 + i * 8.4;
    const y = 120 - i * 3.2 + Math.sin(i * 1.7) * 14;
    return [x, y] as const;
  });
  return (
    <g>
      <rect x={36} y={36} width={408} height={50} rx={10} fill="#0b1222" stroke="rgba(148,163,184,.25)" />
      <text x={52} y={58} className="ca-mono ca-dim">
        In [7]:
      </text>
      <text x={110} y={58} className="ca-mono">
        model = LogisticRegression().fit(X_train, y_train)
      </text>
      <text x={110} y={76} className="ca-mono ca-dim">
        accuracy_score(y_test, model.predict(X_test))
      </text>
      <g transform="translate(60, 104)">
        <rect width={240} height={156} rx={10} fill="#0f182d" stroke="rgba(148,163,184,.2)" />
        {pts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={3.2} fill={i % 3 ? '#2dd4bf' : '#a78bfa'} opacity={0.85} />
        ))}
        <path d="M14 126 L 232 40" stroke="#f2b84b" strokeWidth={2} />
      </g>
      <g transform="translate(320, 120)">
        <text className="ca-label">test accuracy</text>
        <text y={40} className="ca-big">
          80.5%
        </text>
        <text y={64} className="ca-mono ca-dim">
          heart disease
        </text>
      </g>
    </g>
  );
}
