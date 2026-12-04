import { useEffect, useId, useState } from 'react';
import { Play, RotateCcw, Check, Workflow } from 'lucide-react';
type Layer = 'guardrails' | 'retrieval' | 'cache';
const info: Record<string, { title: string; body: string }> = {
  request: {
    title: 'A question enters the system',
    body: 'An authenticated client asks a question. In production, identity, consent, and access policy belong here.',
  },
  guardrails: {
    title: 'Policy before generation',
    body: 'Inspect the request against application rules. This demonstration blocks a request containing a mock account number; real controls require much more than a regular expression.',
  },
  retrieval: {
    title: 'Ground the answer',
    body: 'Retrieve authorised, relevant passages. The demo uses a tiny local policy corpus, with no vector database or external service.',
  },
  model: {
    title: 'The generation boundary',
    body: 'A production language model uses the prompt and retrieved context. Here, a deterministic response demonstrates the flow. No AI API is called.',
  },
  response: {
    title: 'An answer, with its provenance',
    body: 'Return a bounded response and cite its source. Without retrieval, the demo deliberately withholds a policy answer.',
  },
  cache: {
    title: 'Reuse without crossing boundaries',
    body: 'Cache eligible answers within an identity and policy scope. The local demo caches only in component memory; it never stores submitted questions on a server.',
  },
};
export default function ArchitectureDiagram({
  compact = false,
}: {
  compact?: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  const [enabled, setEnabled] = useState<Record<Layer, boolean>>({
    guardrails: true,
    retrieval: true,
    cache: false,
  });
  const [selected, setSelected] = useState('retrieval');
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const [question, setQuestion] = useState(
    'What is the retention period for demo audit logs?',
  );
  const [result, setResult] = useState('');
  const [cached, setCached] = useState<Record<string, string>>({});
  const route = [
    'request',
    ...(enabled.guardrails ? ['guardrails'] : []),
    ...(enabled.retrieval ? ['retrieval'] : []),
    'model',
    'response',
  ];
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => {
      if (route[step] === 'guardrails' && /\b\d{8,}\b/.test(question)) {
        setResult(
          'Request blocked: the input appears to contain an account identifier. Use synthetic data only.',
        );
        setRunning(false);
        return;
      }
      if (step < route.length - 1) {
        setStep((s) => s + 1);
        setSelected(route[step + 1]);
      } else {
        const key = JSON.stringify([
          question,
          enabled.guardrails,
          enabled.retrieval,
        ]);
        let answer: string;
        if (enabled.guardrails && /\b\d{8,}\b/.test(question))
          answer =
            'Request blocked: the input appears to contain an account identifier. Use synthetic data only.';
        else if (enabled.cache && cached[key])
          answer = `Cache hit. ${cached[key]}`;
        else if (!enabled.retrieval)
          answer =
            'No authorised source supplied. I cannot establish the retention policy from this demo.';
        else if (/retention|audit|log/i.test(question))
          answer =
            'Demo policy: retain audit logs for 90 days. Source: synthetic-policy.md §2. This is fictional demo data, not regulatory guidance.';
        else
          answer =
            'No matching passage in the demo corpus. I cannot answer this question from the supplied sources.';
        setResult(answer);
        if (enabled.cache && !answer.startsWith('Cache hit'))
          setCached((c) => ({ ...c, [key]: answer }));
        setRunning(false);
      }
    }, 450);
    return () => clearTimeout(timer);
  }, [running, step, question, enabled, cached]);
  function run() {
    setResult('');
    setStep(0);
    setSelected('request');
    setRunning(true);
  }
  function toggle(key: Layer) {
    setEnabled((e) => ({ ...e, [key]: !e[key] }));
    setResult('');
    setStep(-1);
    document.dispatchEvent(
      new CustomEvent('beta-state', {
        detail: { state: 'confused', duration: 2500 },
      }),
    );
  }
  const nodes = [
    { id: 'request', x: 18, y: 70, w: 116, label: 'Question', sub: 'CLIENT' },
    {
      id: 'guardrails',
      x: 172,
      y: 70,
      w: 136,
      label: 'Guardrails',
      sub: 'POLICY',
    },
    {
      id: 'retrieval',
      x: 350,
      y: 70,
      w: 136,
      label: 'Retrieval',
      sub: 'CONTEXT',
    },
    {
      id: 'model',
      x: 172,
      y: 230,
      w: 136,
      label: 'Language model',
      sub: 'INFERENCE',
    },
    {
      id: 'response',
      x: 350,
      y: 230,
      w: 136,
      label: 'Response',
      sub: 'GROUNDED OUTPUT',
    },
  ];
  return (
    <div className={`architecture ${compact ? 'architecture-compact' : ''}`}>
      <div className="diagram-top">
        <span className="mono">
          <Workflow size={14} /> AI SYSTEM / REQUEST FLOW
        </span>
        <span className="diagram-live">
          {running ? 'TRACING' : 'INTERACTIVE'}
        </span>
      </div>
      <div className="diagram-options">
        {(['guardrails', 'retrieval', 'cache'] as Layer[]).map((key) => (
          <button
            key={key}
            disabled={running}
            aria-pressed={enabled[key]}
            onClick={() => toggle(key)}
          >
            <span className="switch-light">
              {enabled[key] && <Check size={10} />}
            </span>
            {key.charAt(0).toUpperCase() + key.slice(1)}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 520 335"
        className="architecture-svg"
        role="img"
        aria-label="AI request flows through optional guardrails and retrieval, then a language model and response. Use the controls below to inspect each layer."
      >
        <defs>
          <pattern
            id={`grid-${uid}`}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r=".8" fill="currentColor" opacity=".12" />
          </pattern>
        </defs>
        <rect width="520" height="335" fill={`url(#grid-${uid})`} />
        <g className="flow-lines">
          <path d="M134 108h38m136 0h42M418 146v45H240v39M308 268h42" />
          <path d="M76 146v122h96" strokeDasharray="4 5" opacity=".3" />
        </g>
        {running && (
          <path
            className="flow-trace"
            d="M134 108h38m136 0h42M418 146v45H240v39M308 268h42"
          />
        )}
        {nodes.map((n) => {
          const disabled =
            (n.id === 'guardrails' && !enabled.guardrails) ||
            (n.id === 'retrieval' && !enabled.retrieval);
          return (
            <g
              key={n.id}
              className={`diagram-node ${selected === n.id ? 'selected' : ''} ${disabled ? 'disabled' : ''}`}
              onClick={() => setSelected(n.id)}
              style={{ cursor: 'pointer' }}
            >
              <rect x={n.x} y={n.y} width={n.w} height="76" rx="5" />
              <text x={n.x + 14} y={n.y + 25} className="node-sub">
                {n.sub}
              </text>
              <text x={n.x + 14} y={n.y + 51} className="node-title">
                {n.label}
              </text>
              <circle
                cx={n.x + n.w - 14}
                cy={n.y + 23}
                r="3"
                className={running && route[step] === n.id ? 'node-active' : ''}
              />
              {disabled && (
                <path
                  d={`M${n.x + 8} ${n.y + 68}l${n.w - 16} -60`}
                  stroke="currentColor"
                  opacity=".2"
                />
              )}
            </g>
          );
        })}
        <text x="36" y="310" className="diagram-footnote">
          ILLUSTRATIVE / NOT A LIVE MODEL
        </text>
      </svg>
      <div
        className="diagram-layer-buttons"
        aria-label="Inspect architectural layers"
      >
        {Object.keys(info).map((key) => (
          <button
            key={key}
            aria-pressed={selected === key}
            onClick={() => setSelected(key)}
          >
            {key}
          </button>
        ))}
      </div>
      <div className="diagram-explanation" aria-live="polite">
        <strong>{info[selected].title}</strong>
        <p>{info[selected].body}</p>
      </div>
      {!compact && (
        <label className="demo-question">
          Try a synthetic question
          <input
            value={question}
            maxLength={250}
            disabled={running}
            onChange={(e) => setQuestion(e.target.value)}
          />
        </label>
      )}
      <div className="diagram-actions">
        <button className="action-button" disabled={running} onClick={run}>
          <Play size={14} />
          {running ? 'Following the request…' : 'Trace a request'}
        </button>
        <button
          className="icon-button"
          aria-label="Reset architecture demonstration"
          disabled={running}
          onClick={() => {
            setEnabled({ guardrails: true, retrieval: true, cache: false });
            setSelected('retrieval');
            setStep(-1);
            setResult('');
            setCached({});
          }}
        >
          <RotateCcw size={15} />
        </button>
        <span className="mono">
          {enabled.cache ? 'CACHE ENABLED' : 'LOCAL DEMO'}
        </span>
      </div>
      {result && (
        <div className="demo-result" role="status">
          {result}
        </div>
      )}
    </div>
  );
}
