# Portfolio evidence · December 29, 2026

Each link fixes a public GitHub default branch at review time. Paths below are relative to that revision. These revisions identify the reviewed evidence, not necessarily the commit that ran each experiment. Use embedded run metadata where available. I checked source, reports and archived samples without rerunning the benchmarks. Keep the project summaries, case studies and related writing in sync when refreshing a row.

| Repository | Inspected main revision |
|---|---|
| [Soham-portfolio](https://github.com/SohamxP/Soham-portfolio/tree/af4afa439328203661b3d0c8ac0d9847daa91749) | `af4afa439328203661b3d0c8ac0d9847daa91749` |
| [llm-inference-engine](https://github.com/SohamxP/llm-inference-engine/tree/4e40f876f7c557ca696c5ff49845bf6eef2ef7b2) | `4e40f876f7c557ca696c5ff49845bf6eef2ef7b2` |
| [chess-engine](https://github.com/SohamxP/chess-engine/tree/e35e158d00ab209519dd63a31e67f4efdf61fdf3) | `e35e158d00ab209519dd63a31e67f4efdf61fdf3` |
| [campus-ai](https://github.com/SohamxP/campus-ai/tree/c53a3e9ff39e3c792607b488106ff6ab09626c72) | `c53a3e9ff39e3c792607b488106ff6ab09626c72` |
| [RideWise](https://github.com/SohamxP/RideWise/tree/ac3b27da35190042c94cc96110a6b92aecc6a127) | `ac3b27da35190042c94cc96110a6b92aecc6a127` |
| [hotel-management-app](https://github.com/SohamxP/hotel-management-app/tree/3bdec1b0bb9ca8765d52339d21f93cb52fdb18cf) | `3bdec1b0bb9ca8765d52339d21f93cb52fdb18cf` |
| [SohamxP](https://github.com/SohamxP/SohamxP/tree/94e5898be2e6a7a4573ffd780b79d720a42a895f) | `94e5898be2e6a7a4573ffd780b79d720a42a895f` |

## Inference and December 15 article

Local Apple M4, 16 GB, float32 DistilGPT2 on MPS unless specified. Files below live in `benchmarks/`. See `docs/REPRODUCIBILITY.md`. Reported script summaries have no individual trial archive in this revision.

| Observation | Evidence | Workload and boundary |
|---|---|---|
| KV reuse, 712.72 → 158.73 ms (−78%) | cache-m4-mps.json, cache.py | Ten runs per mode, 192 input and 32 output tokens. Synchronized generation excludes tokenization and HTTP. Script checks exact IDs. |
| Serial → batch of four, 201 → 603 tokens/s | README, batch.py | Reported aggregate medians, 6/12/24/48 input, up to 32 output each. Six alternating trials after warm-up, no scheduler or HTTP. |
| Fixed → refill, 371 → 134 ms (−64%), burst 441 → 388 ms | README, continuous.py | Six alternating runs after warm-up, four slots. Median over individual completions differs from median over bursts. Limits 64/4/8/12/4/8/12/4 favor refill. Both batching scripts check greedy IDs. |
| Prefix off → warm, 42.51 → 6.94 ms | README, prefix.py, ../engine/prefix.py | Reported scheduler first token with 768 identical tokens plus a changed suffix. 27 MiB per snapshot, 64 MiB local budget. Deliberately high hit rate. |
| Continuous → 32-token budget, 52.75 → 29.24 ms first prediction, 187.35 → 480.08 ms burst | scheduling-m4-mps.json | Four traces per policy, eight mixed prompts. First request has six tokens. Submission to synchronized turn includes tokenization, excludes HTTP. |
| Serial/fixed/continuous completed 105/152/156 of 176 | admission-m4-mps.json | Four 44-job trials each, paged 192-token pool, eight cancellations each. Queue rejected 63/16/12. Different accepted subsets. Chunked completed 121. |
| Dense → paged, 384 → 442 ms | paged-m4-mps.json | Four trials per mode with row churn, median total. Dense attention still gathers pages. |
| 10.90 → 5.60 successful requests/s within targets | load-m4-mps.json, load.py | 12 → 16 offered/s, two five-second loopback Poisson trials each. Targets 250 ms first token and 25 ms/output token. Separate 30-second file tests 10/s only. |
| Round robin → least load, 158.12 → 42.97 ms | routing-m4-cpu.json | Median of two trial p95s, two CPU processes on one host, 3/s for six seconds plus three long jobs on one replica. Both policies had equal median goodput. |
| Hugging Face → dense engine, 115.11 → 161.76 ms | reference-m4-mps.json | Six trials of one 16-in/32-out generation. Synchronous reference has different serving semantics. |

Public Inference Lab serves a Cloud Run CPU demo. See `engine/api.py` for four active slots, 16 waiters, two allowed bypasses, cancellation, quota and disabled public prefix reuse. `engine/{continuous,chunked,paged,smollm,router,tracing,metrics}.py` implement local alternatives and instrumentation. See `tests/test_{paged,router,resilience,smollm}.py`. The deployed Vue client exposes the lab. `frontend/src/PerformanceResults.vue` loads archived data and `Scheduler.vue` includes simulations. The two portfolio images match `docs/playground.png` and `docs/benchmarks.png` byte for byte. No multi-node or cloud performance inference follows.

## PlySense

Local M4, JDK 25. Paths relative to `docs/benchmarks/`. The public Vue board and Spring Boot API are separate from these local tests.

| Observation | Evidence | Workload and boundary |
|---|---|---|
| 14.884 → 0.387 ms, 38.5× | milestone-m10/h2h_{base,orig,tap}_f{1,2,3}.csv | Median of three JVM fork medians at depth four over 32 positions. Baseline c8ee578 vs tapered search. Original evaluator on new search took 0.422 ms. Several changes together. |
| 58.97 → 0.15 B/node, −99.7%, four → zero GC pauses | lab_datasets.json, milestone-m4/jfr_{before,after}.txt, ../ENGINEERING_CASE_STUDY.md | Separate 7.27M-node profile. Reused static exchange scratch array. JFR sampling identifies the hotspot. These rates differ from the fork CSVs. |
| 1,310 move sets, zero mismatches. Internal 22/1/1 W/D/L | milestone-m10/python_chess_diff.json, holdout_tournament_100ms.json | Differential legal moves vs python-chess. Separate 12 paired openings at 100 ms/move vs conservative configuration. No external rating. |
| 11,303 → 16,941 req/s | baseline-m1/api_bench.json, milestone-m8/api_bench_m8.json | 16 local clients, 800 calls per version, one search per five calls, depths 1–3. Short loopback workload, no Render capacity claim. |
| 193/300 HTTP 503, then 100/100 recovered | milestone-m10/open_loop_saturation.json | Separate search-only burst, one active slot and two queued. |
| One → two Stockfish workers, 7.67 → 3.97 s | ../performance/phase05/FINAL_REPORT.md | Browser job replay, 150 plies. Some best moves changed. Keep one review worker. |

See `src/main/java/com/chessengine/engine/` for BitboardPosition, BitboardSearch and ParallelSearch. TranspositionTable uses striped StampedLocks despite an older lockless comment. Compare `milestone-m5/parallel_scaling.csv` for time versus node throughput. See `api/SearchAdmissionService.java`, `BitboardDifferentialTest.java` and `web-vue/src/lib/analysisCache.ts` for admission, undo invariants and browser caching.

## CampusAI

Local CPU experiments. Paths relative to `benchmarks/`. The deployed Vue/Frappe client includes a preview and recorded labs. Durable jobs and database isolation require migration. Production backend settings were not inspected.

| Observation | Evidence | Workload and boundary |
|---|---|---|
| Tuned fusion 0.7080 nDCG@10, 0.6795 MRR@10, vs BM25 0.6677 and dense 0.6451 nDCG | eval_m3/retrieval_optimization_report.json | 200 development and 300 held-out SciFact queries. BM25/dense weights 0.7/0.3, pool 100, k=10. In-memory ranking excludes database and generation. |
| Reranking hurt both pairs | Same report, ../ai-service/evaluation/optimize_retrieval.py | Default fusion → 20 candidates, 0.6976 → 0.6886, p95 13.70 → 282.61 ms. Tuned → ten, 0.7080 → 0.6843, 13.63 → 194.95 ms. Compare each to its own input ranking. |
| 17,135 chunks, 95.33% Recall@10, 8.2× lower p95 | eval_m4_semantic/pgvector_semantic_report.json | M4, PostgreSQL 17, pgvector, 300 queries. Exact → HNSW ef20, 1.834 → 0.224 ms. IVFFlat ten probes, 0.152 ms at 88.53%. Recall is agreement with exact neighbors. |
| 100K scaled vectors, 97.27% Recall@10 | Same report, ../ai-service/evaluation/benchmark_pgvector_semantic.py | Tiled embeddings plus jitter, HNSW ef160. Exact → HNSW p95 10.053 → 0.958 ms (10.5×). Single-client QPS from inverse mean latency, 107.90 → 1,623.38 (15.0×). The supplied résumé associates 10.5× with throughput. Retain its original bytes and use the report’s separate fields on the site. |
| 297.06 synthetic jobs/s, zero duplicates, ~667 ms recovery | eval_m5/durable_queue_report.json | Four workers × two slots, 100 jobs, 200 chunks, excludes idle drain and ML. Separate SIGKILL case with 0.5 s lease succeeded on attempt two. |
| 40/s target, 89.316 ms p95 on 119 successes. 100/s target, 68.8% rejected | eval_m8b/retrieval_saturation_report.json | Authenticated loopback with local keys and real MiniLM retrieval. One 429 of 120, then 172 of 250. Success-only overload p95 442.894 ms. |
| Pooled rerun rejected 74/120 and 208/250 | eval_m8b_pooled/retrieval_saturation_report.json | Same targets with per-user admission and pooling. Both runs recorded zero 5xx/timeouts and 30/30 recovery. See ../ai-service/evaluation/benchmark_retrieval_saturation.py for successful-only timings. |

See `ai-service/app/worker/queue.py`, `app/db/database.py`, `sql/005_rls_and_runtime_reliability.sql` and tests for durable jobs and RLS. The public client is in `apps/web-vue`.

## Supporting work

- **RideWise** uses `backend/ml/train.py` and `backend/ml/artifacts/{uber,lyft}_metrics.json`. Historical NYC base fares, chronological 80/20 per provider after filtering. Uber 1,127,859 total, 225,572 held out, R² 0.835 and MAE $4.90. Lyft 369,468 total, 73,894 held out, R² 0.894 and MAE $3.15. Offline validation uses observed durations. No live quote comparison or verified active deployment. See `backend/app/services/route_service.py`, `backend/Dockerfile` and Android `repository/RideRepository.java` for Routes, Cloud Run packaging and Firebase.
- **Hotel** uses a serializable reservation transaction and room/date index. See `backend/services/reservationService.ts`, `backend/prisma/schema.prisma`, `backend/tests/reservations.test.ts` and `backend/controllers/stripeWebhookController.ts`. Integration scenarios check overlap and guest-link rollback. Screenshots show local test data. No throughput or live payment claim.
- **Education and E-Sutra** come from the portfolio baseline’s `public/resume.pdf`, SHA-256 `99aa6315bd3c74cde3a09b5b4490b12f53131c382a9494e777d983b55918a058`. Ten endpoints, p99 −63%, throughput 3.2× baseline, catalog latency −45%, redundant queries −50% over 10K+ records, seven migrations and seven indexes. Zero duplicates in 3K+ simulated operations, 12 recovery scenarios, 40 tests, module coverage 70% → 80%. Employer environment, raw runs and absolute baselines are private or unspecified. Treat as reported internship work.
- **Personal updates** use the manually supplied 236-day milestone on December 29, separate from scheduled ratings. The public player record returns `/member/ReheSoham`. The Apple TV season link in `src/personalContent.js` supplies the credited Warner Bros. thumbnail.
