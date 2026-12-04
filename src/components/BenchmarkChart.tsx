import { useState } from 'react';
export interface BenchmarkDatum {
  label: string;
  value: number;
  note?: string;
}
export default function BenchmarkChart({
  title = 'Illustrative latency by configuration',
  unit = 'ms',
  data = [
    { label: 'Direct generation', value: 800, note: 'No retrieval' },
    { label: 'With retrieval', value: 1050, note: 'Includes 250 ms retrieval' },
    { label: 'Cached response', value: 120, note: 'Synthetic cache hit' },
  ],
  illustrative = true,
}: {
  title?: string;
  unit?: string;
  data?: BenchmarkDatum[];
  illustrative?: boolean;
}) {
  const [sort, setSort] = useState(false);
  const rows = sort ? [...data].sort((a, b) => a.value - b.value) : data;
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <figure className="benchmark">
      <div className="component-heading">
        <span className="eyebrow">
          {illustrative ? 'SYNTHETIC DATA / NOT MEASURED' : 'BENCHMARK RESULTS'}
        </span>
        <h3>{title}</h3>
      </div>
      <button
        className="small-button"
        aria-pressed={sort}
        onClick={() => setSort(!sort)}
      >
        {sort ? 'Original order' : 'Sort by latency'}
      </button>
      <div className="benchmark-bars">
        {rows.map((row) => (
          <div className="benchmark-row" key={row.label}>
            <div>
              <span>{row.label}</span>
              <strong>
                {row.value.toLocaleString()} {unit}
              </strong>
            </div>
            <div className="benchmark-track">
              <div style={{ width: `${(row.value / max) * 100}%` }} />
            </div>
            {row.note && <small>{row.note}</small>}
          </div>
        ))}
      </div>
      <figcaption>
        {illustrative
          ? 'Values are invented to demonstrate the chart. They do not represent any vendor, model, or production system.'
          : 'See the accompanying article for methodology, hardware, dataset and limitations.'}
      </figcaption>
    </figure>
  );
}
