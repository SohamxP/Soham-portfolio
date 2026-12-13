import { engineSnapshot } from './data';

const stages = [
  ['Playground → FastAPI', 'The Vue client posts a prompt, output limit, temperature and optional seed to /generate.'],
  ['Validation and admission', 'Check input bounds, apply the shared public quota, then tokenize and check remaining context.'],
  ['FIFO queue', 'Hold up to 16 waiting requests. A disconnect removes a waiting job or flags a running one for cancellation.'],
  ['Continuous scheduler', 'Before each step, drop finished or cancelled rows and refill up to four active slots from the queue.'],
  ['Autoregressive decoder', 'Select and merge per-request KV rows. Optional LRU prefix reuse during prefill is disabled in public mode.'],
  ['DistilGPT2 on PyTorch', 'Run a masked forward pass. The decoder picks a token greedily or samples with temperature and an optional seed.'],
  ['HTTP stream → client', 'Deliver tokens through each job’s event queue. Return unfinished jobs to the scheduler until end of text or the token limit.'],
];

export function InferenceFlow() {
  return <figure className="inference-flow">
    <ol>{stages.map(([name, note]) => <li key={name}><strong>{name}</strong><span>{note}</span></li>)}</ol>
    <figcaption>Prometheus metrics at <code>/metrics</code> track queue delay, active requests and token generation across the pipeline.</figcaption>
  </figure>;
}

function Comparison({row}) {
  const maximum = Math.max(...row.values);
  return <figure className="comparison">
    <figcaption><strong>{row.metric}</strong> <span>{row.change}</span></figcaption>
    {row.values.map((value, i) => <div className="bar-row" key={row.labels[i]}>
      <span>{row.labels[i]}</span>
      <span aria-hidden="true"><i style={{width: (100 * value / maximum) + '%'}}/></span>
      <span>{value.toFixed(2)} {row.unit}</span>
    </div>)}
    <p>{row.workload} <a href={engineSnapshot + '/benchmarks/' + row.script + '.py'} target="_blank" rel="noopener noreferrer">{row.script}.py ↗</a></p>
  </figure>;
}

export function InferenceResults({detail}) {
  return <>
    <h2>Local benchmarks · Apple M4/MPS</h2>
    <p>December 13, 2026 · DistilGPT2 in float32 on a 10-core Apple GPU with 16 GiB unified memory. These medians exclude tokenization and HTTP. Each pair starts at zero and uses its own scale.</p>
    {detail.benchmarks.map(row => <Comparison key={row.script} row={row}/>)}
    <p>All four workloads passed greedy output checks. The prefix test compares just the first token. Sampling and other prompts can produce different results.</p>
    <details className="reproduce"><summary>Reproduce the local comparisons</summary>
      <p>Install the dependencies at engine revision <code>8650fbc</code> and load DistilGPT2 on an MPS Mac. The linked README documents earlier runs. The figures here come from the December 13 rerun.</p>
      <pre>{detail.benchmarks.map(({script}) => 'python -m benchmarks.' + script + (script === 'cache' ? ' --device mps --runs 10' : '')).join('\n')}</pre>
    </details>
    <h2>Public demo · Cloud Run CPU</h2>
    <p>With six input tokens and 16 generated tokens, ten warm requests reached a median <strong>97 ms to first token</strong> and <strong>27 tokens/s</strong> overall at the client.</p>
    <table className="measurements">
      <caption>Client medians · 10 warm requests per prompt length · December 13, 2026</caption>
      <thead><tr><th scope="col">Input<br/>tokens</th><th scope="col">TTFT<br/>(ms)</th><th scope="col">Total<br/>(ms)</th><th scope="col">Overall<br/>tokens/s</th></tr></thead>
      <tbody>{detail.warmRequests.map(([length, ...values]) => <tr key={length}>
        <th scope="row">{length}</th>{values.map((value,i) => <td key={i}>{value.toFixed(2)}</td>)}
      </tr>)}</tbody>
    </table>
    <p>All 30 requests succeeded and generated exactly 16 tokens. Greedy output matched across repetitions of each prompt.</p>
    <p>Across all 30 requests, mean queue delay was 6.27 ms. The server averaged 144.38 ms to first token and 698.38 ms to completion. The client measured 184.86 ms and 734.60 ms respectively.</p>
    <h2>Keeping the demo within its limits</h2>
    <p>I deployed one Docker container over HTTPS on Google Cloud Run, capped at one instance with 2 vCPUs and 2 GiB of memory. CPU inference keeps the demo small. Cloud Run accepts up to 20 concurrent requests, while the engine generates for four at a time.</p>
    <p>Each request has a 1,024-token context including up to 128 new tokens. A full queue returns HTTP 503. All visitors share 24 generation attempts per rolling minute (HTTP 429 once exhausted). Cancellation frees slots for waiting jobs.</p>
    <p>I disabled shared prefix storage to avoid retaining prompt state across visitors. Interactive load tests stay local so one click can’t consume several visitors’ share of the quota.</p>
    <p>The verification run passed 49 tests (46 backend and 3 frontend). GitHub Actions checks changes. Both <code>main</code> and <code>cloud-run-public-demo</code> require a pull request and a passing test check.</p>
    <h2>Code and methodology</h2>
  </>;
}
