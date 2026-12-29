import { engineSnapshot } from './data';

const stages = [
  ['Playground → FastAPI', 'The Vue client posts a prompt, output limit, temperature and optional seed to /generate.'],
  ['Validation and admission', 'Check input bounds, apply the shared public quota, then tokenize and check remaining context.'],
  ['Bounded queue', 'Up to 16 jobs wait for a slot. A full queue returns HTTP 503.'],
  ['Continuous scheduler', 'Refill up to four active slots between steps. A disconnect removes a waiting job or flags an active row for cleanup.'],
  ['Prefill and decode', 'Process the prompt, then reuse its attention keys and values on each step. The public service disables cross-request prefix sharing.'],
  ['DistilGPT2 on PyTorch', 'Run a masked forward pass and choose a token greedily or sample with temperature and an optional seed.'],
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
    <p>I ran these tests on a MacBook Air with 16 GB of unified memory. The caching and batching tests use DistilGPT2 on MPS. The <a href={engineSnapshot + '/README.md#reproduce-measurements'}>published batching results</a> summarize six alternating runs per mode after warm-up. Both scripts check token IDs against serial greedy decoding. <a href={engineSnapshot + '/benchmarks/batch.py'}>Fixed batch</a> · <a href={engineSnapshot + '/benchmarks/continuous.py'}>Continuous batch</a></p>
    <p>Inspect the raw trials for <a href={engineSnapshot + '/benchmarks/admission-m4-mps.json'}>admission</a>, <a href={engineSnapshot + '/benchmarks/scheduling-m4-mps.json'}>chunked prefill</a> and <a href={engineSnapshot + '/benchmarks/paged-m4-mps.json'}>paged versus dense storage</a>. Each chart below uses its own scale.</p>
    {detail.benchmarks.map(row => <Comparison key={row.script} row={row}/>)}
    <h2>Public demo · Cloud Run CPU</h2>
    <p>The demo shares a generation quota across visitors. Performance Lab reads archived trials, so exploring a load test sends no prompts to the model. The routing visualization is a simulation.</p>
    <h2>Code and methodology</h2>
  </>;
}
