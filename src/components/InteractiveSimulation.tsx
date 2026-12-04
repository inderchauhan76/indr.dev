import { useState } from 'react';
export default function InteractiveSimulation() {
  const [tokens, setTokens] = useState(300);
  const [rate, setRate] = useState(60);
  const [retrieval, setRetrieval] = useState(true);
  const time = tokens / rate + (retrieval ? 0.25 : 0) + 0.4;
  return (
    <div className="simulation">
      <div className="component-heading">
        <span className="eyebrow">INTERACTIVE SIMULATION</span>
        <h3>Where does the time go?</h3>
        <p>A simple latency model. Adjust the assumptions, watch the result.</p>
      </div>
      <div className="simulation-grid">
        <div>
          <label htmlFor="sim-tokens">
            Output tokens <output>{tokens}</output>
          </label>
          <input
            id="sim-tokens"
            type="range"
            min="50"
            max="1000"
            step="50"
            value={tokens}
            onChange={(e) => setTokens(+e.target.value)}
          />
          <label htmlFor="sim-rate">
            Generation rate <output>{rate} tokens/s</output>
          </label>
          <input
            id="sim-rate"
            type="range"
            min="10"
            max="150"
            step="5"
            value={rate}
            onChange={(e) => setRate(+e.target.value)}
          />
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={retrieval}
              onChange={(e) => setRetrieval(e.target.checked)}
            />
            Add retrieval (+250 ms)
          </label>
        </div>
        <div className="simulation-result" aria-live="polite">
          <span className="mono">ESTIMATED END-TO-END LATENCY</span>
          <strong>
            {time.toFixed(2)}
            <small>s</small>
          </strong>
          <span>
            0.40s fixed + {retrieval ? '0.25s retrieval + ' : ''}
            {(tokens / rate).toFixed(2)}s generation
          </span>
        </div>
      </div>
      <p className="component-disclaimer">
        Illustrative calculation, not a measured benchmark. Assumes constant
        generation rate, no queueing, and no network variability. Time to first
        token is a separate metric.
      </p>
    </div>
  );
}
