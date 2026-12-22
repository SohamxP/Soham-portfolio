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
    <p>{row.workload} <a href={engineSnapshot + '/benchmarks/' + row.script + '.py'} target="_blank" rel="noopener noreferrer">{row.script}.py ↗</a> · <a href={engineSnapshot + '/benchmarks/' + row.artifact + '.json'} target="_blank" rel="noopener noreferrer">Raw trials ↗</a></p>
  </figure>;
}

export function InferenceResults({detail}) {
  return <>
    <h2>Local benchmarks · Apple M4</h2>
    <p>These experiments ran on a MacBook Air with 16 GB unified memory. Each comparison uses its own scale.</p>
    {detail.benchmarks.map(row => <Comparison key={row.script} row={row}/>)}
    <h2>Public demo · Cloud Run CPU</h2>
    <p>The live service streams individual requests. Its shared generation quota and disabled cross-request prefix cache keep public sessions bounded. The local load and routing experiments can be explored without sending traffic to the model.</p>
    <h2>Code and methodology</h2>
  </>;
}
