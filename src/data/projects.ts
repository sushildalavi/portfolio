/**
 * Figures are rounded from each repository's README and recorded benchmark files,
 * which also say how they were measured.
 */
export interface Metric {
  value: string;
  label: string;
}

/** The long form behind a project's own page. Every number comes from the repository. */
export interface CaseStudy {
  problem: string[];
  approach: { title: string; detail: string }[];
  metrics: Metric[];
  measured: string;
  limits: string[];
}

export interface Project {
  /** Repository name, also the page address: /projects/<slug>/ */
  slug: string;
  title: string;
  summary: string;
  result?: Metric;
  technologies: string[];
  github: string;
  group: "more" | "student";
  caseStudy?: CaseStudy;
}

export type StudiedProject = Project & { caseStudy: CaseStudy };

export const hasCaseStudy = (project: Project): project is StudiedProject =>
  project.caseStudy !== undefined;

const repo = (name: string) => `https://github.com/sushildalavi/${name}`;

/** Listed in the order they appear on the page. */
export const projects: Project[] = [
  {
    slug: "aegisfs",
    title: "aegisfs",
    summary: "A distributed file system that keeps three copies of every file.",
    result: {
      value: "~2× faster",
      label: "typical 100 MiB save, ~500 to ~250 ms",
    },
    technologies: ["C++20", "OpenSSL", "Docker"],
    github: repo("aegisfs"),
    group: "more",
    caseStudy: {
      problem: [
        "AegisFS is a distributed file system in C++20. It keeps three copies of each file on three nodes, with no leader and no metadata server. Any node can coordinate any request.",
        "Without a leader, nodes can disagree about who is alive, crash halfway through a write, or receive retries twice. The hard part is saying exactly what a read guarantees under those conditions, then testing that it holds.",
      ],
      approach: [
        { title: "Consistent hashing for placement", detail: "File names and node ids are hashed with SHA-256 onto a ring with 64 virtual points per node. Every node with the same membership view computes the same three replicas." },
        { title: "Gossip membership", detail: "SWIM-style gossip with suspect and failed states and indirect probes, so one broken link does not remove a healthy node." },
        { title: "Crash-safe immutable segments", detail: "Each create or append is a new segment listed in a checksummed manifest. Both are written to staging, fsynced and renamed, and recovery removes anything a crash left half-written." },
        { title: "Honest write and read answers", detail: "Writes answer OK only when all three replicas commit, and DEGRADED with a count otherwise. A replica that is missing an append this client already had acknowledged answers STALE instead of serving old data." },
        { title: "Ordering without consensus", detail: "Appends are ordered by Lamport timestamp with a fixed tie-break, so replicas converge. The README says plainly that this is not linearizable." },
      ],
      metrics: [
        { value: "532 → 264 ms", label: "Median time to create a 100 MiB file, before and after write-path changes (n=80 per build, -50.5%)." },
        { value: "132 / 132", label: "C++ tests passing on Linux CI, also under AddressSanitizer and UBSan." },
        { value: "10", label: "Defects found during a verification pass, each reproduced by a failing test first and then fixed." },
        { value: "71.2 ops/s", label: "Peak throughput for 4 KiB appends. It stopped rising at five clients, with nodes and clients on one laptop." },
      ],
      measured: "Everything ran on one Apple M3 laptop (8 cores, 16 GB) over loopback, with five nodes and three replicas. The 100 MiB comparison alternated builds on fresh clusters with an editor and other apps running. Each client operation started a new process, and macOS fsync does not force data to disk, so absolute times are friendlier than real hardware would give.",
      limits: [
        "Only tested as processes and containers on one machine, never on separate hosts. Not meant for production.",
        "No linearizability, and no delete, rename or per-file permissions. A DEGRADED write can be lost if its few replicas lose their disks before repair runs.",
        "Tail latency was noisy between runs: p95 went from 294 ms in an earlier run to about 1.0 s here, so only the median is worth quoting. ThreadSanitizer was not rerun over the whole suite on the final code.",
      ],
    },
  },
  {
    slug: "syncspace",
    title: "syncspace",
    summary:
      "A shared document editor that keeps working offline and merges edits.",
    result: { value: "~300", label: "live connections, ~20 ms typical reply" },
    technologies: ["TypeScript", "NestJS", "PostgreSQL", "Redis"],
    github: repo("syncspace"),
    group: "more",
    caseStudy: {
      problem: [
        "Several people edit the same document at once, often through different API servers. Every edit the editor marks as saved must end up in the stored document, and every open copy has to match it, even when a server, the database or Redis fails partway through.",
        "Access rules make it harder. A viewer, a removed member or a signed-out session must not be able to keep writing through a socket that is already open.",
      ],
      approach: [
        { title: "Yjs for merging edits", detail: "Each browser holds a Yjs copy and sends small updates, batched over about 50 ms. Yjs merges concurrent and offline edits without an operational-transform server." },
        { title: "PostgreSQL as source of truth", detail: "Each update gets a server-assigned version in one transaction, and a client-chosen update id makes retries safe. The editor only shows \"Saved\" after that commit." },
        { title: "Redis may lose events", detail: "Updates fan out to other API instances over a Redis stream. Every 10 seconds each instance announces the latest saved version, and a client with a gap fetches the document again." },
        { title: "Permission check on every write", detail: "The API checks the sender's session and role before storing each update. Role changes and revoked sessions are also pushed to open sockets." },
        { title: "Fault injection, not just load", detail: "A script pauses, freezes and kills Redis, PostgreSQL and API instances while 22 clients keep editing. Early runs found six defects, including silent divergence and both servers crashing when PostgreSQL was killed." },
      ],
      metrics: [
        { value: "120,000", label: "Updates sent across 42 load runs. All were acknowledged and none was missing from the saved document." },
        { value: "12,231 / 12,231", label: "Updates acknowledged during a 90 s PostgreSQL outage followed by a 90 s Redis outage. None missing afterwards." },
        { value: "0", label: "Clients left behind at any checkpoint in the redis, database and outage fault scenarios." },
        { value: "6", label: "Defects the fault-injection tests found and that were then fixed." },
      ],
      measured: "Load runs: one Apple M3 laptop (16 GB) with Node 22, two API instances, and PostgreSQL 16 and Redis 7 in Docker. Load average was 6.6 to 13.2 from other apps, and each workload ran three times. Client counts are WebSocket connections opened by one signed-in user, not separate people.",
      limits: [
        "Latency was too variable to compare versions. Repeated runs of the same workload differed by up to two orders of magnitude, so the repo reports correctness, not speed.",
        "Tested on one machine only. Network partitions, a full disk, database failover and outages longer than 90 s are not covered.",
        "After a missed event, a client can stay out of date for about 20 s or longer. This comes from reading the code, not from a test.",
      ],
    },
  },
  {
    slug: "nanoserve",
    title: "nanoserve",
    summary: "A small server that runs a language model on Apple Silicon.",
    result: { value: "~80%", label: "of model steps batched, up from none" },
    technologies: ["Python", "PyTorch", "FastAPI"],
    github: repo("nanoserve"),
    group: "more",
    caseStudy: {
      problem: [
        "Serving libraries hide the parts that decide latency: how requests are queued, when they share a forward pass, and what a KV cache costs. I wanted to build those parts myself on a laptop and measure them.",
        "nanoserve is a small serving engine for one model, TinyLlama-1.1B-Chat, on Apple Silicon (PyTorch on MPS). The hard part is batching on real hardware. Sequences can only share a forward pass while their caches are the same length, and a batched pass is not free.",
      ],
      approach: [
        { title: "Own decode loop", detail: "One background thread calls model.forward directly with a KV cache per sequence and streams tokens to each request through its own queue. A FastAPI server exposes part of the OpenAI chat completions API, with streaming." },
        { title: "Two admission policies", detail: "fcfs fills free slots as soon as they open. synchronized waits for the running batch to finish, which is batch-at-a-time rather than true continuous batching, but it is the mode where steps actually get batched." },
        { title: "Prefix cache", detail: "A bounded LRU of KV snapshots lets a request reuse the longest shared token prefix (at least 8 tokens) and only prefill the rest. It copies tensors; it is not paged KV." },
        { title: "Weight-only quantization", detail: "Hand-written INT8 and packed INT4 layers plus a torchao INT8 path. They dequantize to fp16 before multiplying, so they save memory but run slower here." },
        { title: "Benchmarks and parity tests", detail: "A harness compares the engine with Hugging Face generate, llama.cpp and MLX under closed-loop and Poisson load. Parity tests check that greedy output matches a reference for batched, interleaved and prefix-cached sequences." },
      ],
      metrics: [
        { value: "0.00 → 0.83", label: "Share of forward steps that were batched, fcfs vs synchronized admission (fp16, Poisson 2 req/s, 20 requests)" },
        { value: "0.74 → 0.82", label: "Requests per second in the same two runs. A modest gain, because a batched fp16 pass took about 3× as long as a single one" },
        { value: "33.7 → 258.4 ms", label: "Median forward pass, fp16 vs hand-written INT8, serial engine. Quantization made it slower on this device" },
        { value: "+0.01%", label: "Perplexity change from fp16 to INT8 on a 21,550-token WikiText-2 slice. INT4 with per-row scales: +34.6%" },
      ],
      measured: "Single runs recorded in April 2026 on an Apple Silicon MacBook Air, with 10 to 100 requests each, by earlier revisions of the code. Quality numbers use a 512-token sliding window on WikiText-2 and the first 100 HellaSwag validation items.",
      limits: [
        "The recorded runs have not been reproduced, and tokens-per-second columns are not comparable across backends. The MLX speed rows measured a different workload.",
        "Batched decoding mostly happens in synchronized mode. With fcfs, requests join mid-flight but the engine then decodes mostly one sequence at a time.",
        "Out of scope: paged KV cache, sampling, authentication and multiple models. There is no CI.",
      ],
    },
  },
  {
    slug: "sourcery",
    title: "sourcery",
    summary:
      "Answers questions about research papers and cites where each claim came from.",
    result: {
      value: "~0.85",
      label: "AUC for citation scoring, ~500 labelled claims",
    },
    technologies: ["Python", "FastAPI", "pgvector", "React"],
    github: repo("sourcery"),
    group: "more",
    caseStudy: {
      problem: [
        "Sourcery answers questions about scholarly papers, from PDFs you upload or from public scholarly APIs, with an inline citation on each claim.",
        "The hard part is trust. A model can attach a citation to a sentence the source does not support. So each cited passage also gets a support score, and that score is only useful if it is calibrated against human labels.",
      ],
      approach: [
        { title: "Two retrieval paths", detail: "Uploads are chunked into pgvector and searched by embedding, then reordered by lexical signals. Public queries fan out to OpenAlex, arXiv, Crossref and Semantic Scholar, and the results are deduplicated and ranked." },
        { title: "Citations per claim", detail: "The model must cite a source for each claim. Uncited sentences are prefixed with \"Some evidence suggests\", and an answer with almost no citations is replaced by an extractive one." },
        { title: "Three-feature support score", detail: "Each cited passage gets M (model-judged entailment), S (retrieval stability) and A (lexical agreement across sources). A logistic function combines them." },
        { title: "Abstain or ask", detail: "Heuristics refuse to answer when evidence is missing or barely overlaps the question, and ask which sense is meant for some ambiguous terms." },
        { title: "Cross-validation grouped by source", detail: "I cross-validated the logistic with folds grouped by query and by paper, so a score is never tested on the same question or paper it was fitted on." },
      ],
      metrics: [
        { value: "0.841", label: "AUC of the support score, 5-fold cross-validation grouped by query (530 labeled pairs)" },
        { value: "0.163", label: "Brier score, 5-fold cross-validation grouped by paper (constant base-rate guess: 0.250)" },
        { value: "0.786", label: "AUC of the model-judged entailment feature (M) alone, same 530 pairs" },
        { value: "0.243", label: "Brier score of the default, unfitted weights the app uses today, same pairs" },
      ],
      measured: "530 cited-sentence and snippet pairs drawn from answers about a 15-paper corpus, labeled supported or unsupported in three workbooks and resolved by majority vote (267 supported). The fit and cross-validation reproduce from committed files. There is no separate held-out test set.",
      limits: [
        "The fitted weights are off by default, and the features at serving time are computed differently from those used for fitting. For example, S is zero for every public-source pair. Treat the badges in the app as relative hints, not probabilities.",
        "The three label sets agree only moderately (average Cohen's kappa 0.47), and the repo does not record who produced them.",
        "It is a single-user prototype with no authentication.",
      ],
    },
  },
  {
    slug: "traceback",
    title: "traceback",
    summary:
      "Finds which microservice caused an outage and shows the evidence, or says it doesn't know.",
    result: {
      value: "~97%",
      label: "right first guess on 90 incidents from a system it never saw",
    },
    technologies: ["Python", "LangGraph", "scikit-learn", "FastAPI"],
    github: repo("traceback"),
    group: "more",
    caseStudy: {
      problem: [
        "When one microservice slows down, every service that calls it slows down too. The loudest dashboard is usually a victim, not the cause.",
        "A language model handed a pile of telemetry tends to blame whichever service shows up most, which is often the victim again. I wanted to see how far a small local model could get at root-cause analysis, and what it takes to trust its answer.",
      ],
      approach: [
        { title: "Statistical ranker first", detail: "For each service, the ranker measures how far CPU, memory, disk, sockets, latency, errors and request rate moved after the fault started. A logistic regression turns that into a ranked list of suspects." },
        { title: "Model checks, not guesses", detail: "Letting the model run the whole investigation tied with simply asking it and took about seven times as long. So the ranker decides, and a local 7B model gathers evidence on the top suspect." },
        { title: "Verify or abstain", detail: "Every piece of cited evidence must exist, belong to the incident and show an anomaly on the blamed service. If it doesn't, Traceback says it doesn't know." },
        { title: "Read-only tools", detail: "The agent (LangGraph) gets ten typed, read-only tools for metrics, traces, logs, deployments and config. Logs and code reach the model as quoted data, never as instructions." },
        { title: "Checks against fooling myself", detail: "I ranked a window that ends before the fault, where nothing should be found, and shifted the fault start time by a minute each way." },
      ],
      metrics: [
        { value: "0.944", label: "Ranker top-1 accuracy, Online Boutique test split (36 held-out cases)" },
        { value: "0.967", label: "Ranker top-1 accuracy, Sock Shop (90 cases, never used for fitting)" },
        { value: "0.756", label: "Ranker top-1 accuracy, Train Ticket (90 cases, never used for fitting, dozens of services)" },
        { value: "33 of 35", label: "Ranker + model diagnoses correct on the Online Boutique test cases it answered (abstained on 1 of 36)" },
      ],
      measured: "All numbers come from RCAEval, a public benchmark of microservice incidents with known causes. The ranker was fitted on the Online Boutique train split, and its accuracy above involves no language model. The agent ran qwen2.5:7b-instruct through Ollama on an M3 MacBook Air with 16 GB. On a placebo window before the fault, top-1 fell to 0.03 (Online Boutique) and 0.08 (Sock Shop), which is chance.",
      limits: [
        "The ranker depends on knowing when the fault started. Starting a minute late drops Sock Shop top-1 from 0.97 to 0.87. Only a one-minute shift was tested.",
        "It transfers less well to my own fault lab. Over 48 runs it put the cause first 0.56 of the time, but in the top three only 0.85 of the time, against 0.94 for the simpler heuristic ranker.",
        "There is no authentication. It is meant to run on localhost only.",
      ],
    },
  },
  {
    slug: "converge",
    title: "Converge",
    summary:
      "Processes events, retries failures and recovers when a worker crashes.",
    result: {
      value: "~4K/s",
      label: "100K events, one worker killed, none lost (simulated work)",
    },
    technologies: ["Go", "Python", "Redis Streams", "PostgreSQL"],
    github: repo("converge"),
    group: "more",
    caseStudy: {
      problem: [
        "Converge takes in workflow events over HTTP, processes them with Go workers on Redis Streams, retries failures and dead-letters the ones that keep failing. It then reports whether the system has fully drained.",
        "The hard part is a worker dying mid-event. Its messages must be picked up again without losing events or recording one twice. The real work is simulated, so the tests measure the queueing and database path.",
      ],
      approach: [
        { title: "Idempotent intake with an outbox", detail: "The API deduplicates on an application-scoped idempotency key and writes the event and an outbox row in one transaction. If publishing to Redis fails, the event can be republished later." },
        { title: "Database first, then acknowledge", detail: "A worker locks the event row, does the work, and commits the attempt and new status before acknowledging the stream message. The model is at-least-once with idempotent results, not exactly-once." },
        { title: "Retries and dead letters", detail: "Failed attempts retry after 0, 10 and 30 seconds. After 4 attempts by default the event goes to a dead-letter table that can be replayed." },
        { title: "Reclaiming stalled messages", detail: "Every five seconds workers use XAUTOCLAIM to take over messages that a dead worker left pending past the claim timeout." },
        { title: "A convergence check", detail: "One endpoint reports converged only when nothing is pending or in flight and no event has two successful attempts." },
      ],
      metrics: [
        { value: "100,000 / 100,000", label: "Events that succeeded in each of three runs where one of four workers was killed after 6 s and restarted 5 s later." },
        { value: "0", label: "Events processed twice in those three runs." },
        { value: "25.3–25.5 s", label: "Total time to finish all 100,000 events per run, with a 15 s claim timeout." },
        { value: "70.4 s", label: "The same test with the 60 s default claim timeout, because the killed worker's events wait longer to be retaken." },
      ],
      measured: "Run on 28 November 2026 on one Apple M3, Docker with 8 CPUs, with events sent in batches of 500. Each event's processing is an 8 to 31 ms sleep, so the numbers reflect queueing and database overhead, not real work.",
      limits: [
        "Worker processing is simulated. The AI judge is a stub: with an API key set it records a fixed pass with score 0.9 without reading the reply.",
        "The outbox is not drained automatically, and the recovery endpoint republishes rows that were already delivered. Workers skip finished events.",
        "Not safe to expose publicly. Some endpoints are unauthenticated, and the production Compose file is incomplete.",
      ],
    },
  },
  {
    slug: "driftgate",
    title: "driftgate",
    summary: "Warns you when the shape of an API's data changes.",
    result: { value: "32K", label: "requests from 200 users, no failures" },
    technologies: ["Python", "FastAPI", "PostgreSQL", "MongoDB"],
    github: repo("driftgate"),
    group: "more",
  },
  {
    slug: "sidequest",
    title: "Sidequest",
    summary: "A map for finding places nearby and planning trips.",
    result: { value: "~2× faster", label: "nearby search across 100K places" },
    technologies: ["Java", "Spring Boot", "Angular", "PostGIS"],
    github: repo("sidequest"),
    group: "more",
  },
  {
    slug: "plantrace",
    title: "plantrace",
    summary: "Finds PostgreSQL queries that have become slower.",
    result: { value: "8 of 8", label: "kinds of slowdown caught in tests" },
    technologies: ["C++20", "Python", "PostgreSQL"],
    github: repo("plantrace"),
    group: "more",
    caseStudy: {
      problem: [
        "A PostgreSQL query can get slower without any code change. An index gets dropped, or the planner picks a sequential scan. pg_stat_statements has the numbers, but it only keeps cumulative counters and no plan history.",
        "plantrace collects query statistics and execution plans, stores their history, and applies fixed rules to spot regressions such as a latency jump or an index scan turning into a sequential scan. A web console shows queries, plans, findings and reports. It runs locally with Docker Compose.",
      ],
      approach: [
        { title: "C++ collector over Kafka", detail: "A C++20 program reads pg_stat_statements, normalises and hashes each statement, tries EXPLAIN on reads, and publishes Protocol Buffers events to Redpanda. A Python collector inside the backend is the second path." },
        { title: "Safe event consumer", detail: "The FastAPI backend skips duplicate events by ID, retries failures with backoff, and sends events that still fail to a dead-letter topic and table." },
        { title: "Fixed regression rules", detail: "Each new snapshot is compared with the last one. Seven rules with set thresholds, such as mean time at least 2× or an index plan replaced by a sequential scan, each with a severity." },
        { title: "Model output with a fallback", detail: "An optional LangGraph investigator writes a report from a query's evidence. If model output fails schema checks or cites signals not in the evidence, the rule-based report is used instead." },
      ],
      metrics: [
        { value: "0", label: "Events dead-lettered in each benchmark run, at 10,000, 50,000 and 100,000 synthetic events" },
        { value: "7,998–9,068/s", label: "Publish rate into Kafka across the three benchmark runs, in events per second" },
        { value: "~280–290/s", label: "Events stored per second by the consumer, which handles one record at a time with synchronous database calls" },
        { value: "327.0 s", label: "p95 publish-to-stored latency in the 100,000-event run, because the consumer is far slower than the producer" },
      ],
      measured: "Local runs on 27 May 2026, before the project was renamed, using a script that publishes synthetic events and waits for the backend to store them. It measures the Kafka consumer path only, not collection from PostgreSQL, and has not been reproduced since.",
      limits: [
        "The consumer is the bottleneck: one record at a time with synchronous database calls. It also commits offsets automatically, so events can be lost if the backend stops mid-batch.",
        "Comparisons use lifetime averages from cumulative counters, so normal growth in call counts can trigger a call spike. The C++ collector gets no plan for statements stored with $1 placeholders.",
        "The API has no authentication and the Compose defaults use known passwords. It is meant for a trusted local machine.",
      ],
    },
  },
  {
    slug: "soapflow",
    title: "soapflow",
    summary:
      "Drafts clinical notes from doctor and patient transcripts. A research project.",
    result: {
      value: "~2×",
      label: "ROUGE-L over rules, on mock consultations",
    },
    technologies: ["Python", "FastAPI", "React", "MLX"],
    github: repo("soapflow"),
    group: "more",
    caseStudy: {
      problem: [
        "soapflow is a research project that turns a doctor-patient transcript into a SOAP note (Subjective, Objective, Assessment, Plan). It is not a medical device and must not be used with real patient data.",
        "The hard part is not calling a model. It is getting output that always has the four sections, comparing models fairly, and being honest that word-overlap scores do not measure clinical correctness.",
      ],
      approach: [
        { title: "Six swappable backends", detail: "Keyword rules with no model, OpenAI, Anthropic, Groq, Ollama, or MLX with an optional LoRA adapter. The default is local demo mode, so test transcripts don't leave the machine unless a hosted provider is chosen explicitly." },
        { title: "Structured output, then checks", detail: "Model output is parsed as JSON, with a repair step for a cut-off tail, and normalised to four sections. A validator then flags problems such as missing speaker labels or an Objective section with no measurements." },
        { title: "One dataset format", detail: "Adapters convert several public and credentialed clinical datasets into one transcript-and-note format, so the same scripts can build splits and fine-tune with MLX or the OpenAI API." },
        { title: "Evaluation through the API", detail: "A batch script sends a test set through the running backend and scores each note against its reference with ROUGE and BLEU, so every backend is measured the same way." },
      ],
      metrics: [
        { value: "0.0947 → 0.1757", label: "ROUGE-L, keyword rules vs Qwen 2.5 7B (Ollama) with one worked example, on 57 PriMock57 mock consultations" },
        { value: "0.1819 → 0.3223", label: "ROUGE-1 for the same two runs" },
        { value: "57.6 s", label: "Mean time per note for the Qwen 2.5 7B run, vs 2 ms for keyword rules" },
        { value: "0.04 of 4", label: "Mean populated SOAP sections from a LoRA fine-tune of Qwen 2.5 1.5B. Both fine-tunes failed because of faulty training data" },
      ],
      measured: "Single runs recorded on 2026-05-02 on an Apple M3 with 16 GB of memory, against the 57 PriMock57 mock primary-care consultations. The dataset is not in the repo and the runs have not been reproduced.",
      limits: [
        "Absolute scores are low, and ROUGE measures word overlap, not clinical correctness. The worked example was written with the test notes in view, and no held-out set confirms the gain.",
        "The two LoRA runs produced almost empty notes, traced to adapters that put whole notes into the Subjective field. No retrained model has been evaluated.",
        "Most of the API is unauthenticated, and transcripts go to hosted providers unredacted. It is a research build, not something to run on patient data.",
      ],
    },
  },
  {
    slug: "retina",
    title: "retina",
    summary:
      "Finds images from a text description or a similar picture, on your own computer.",
    result: {
      value: "~64%",
      label: "of searches find the right image in the top 10, across 8K images",
    },
    technologies: ["Python", "CLIP", "FAISS", "React"],
    github: repo("retina"),
    group: "more",
  },
  {
    slug: "veritas",
    title: "veritas",
    summary:
      "Checks a claim against evidence and says whether it is supported.",
    result: {
      value: "~0.72",
      label: "F1 when given the right evidence, ~0.39 when it finds its own",
    },
    technologies: ["Python", "FastAPI", "React", "DeBERTa"],
    github: repo("veritas"),
    group: "more",
    caseStudy: {
      problem: [
        "Veritas checks a claim against evidence and returns supported, refuted or not enough info.",
        "With the right evidence in hand, a verifier model does reasonably well. In practice it first has to find that evidence, and errors from retrieval and from the verifier get mixed together. I wanted to measure how much each one costs.",
      ],
      approach: [
        { title: "Retrieve, then verify", detail: "BM25 finds candidate passages and a fine-tuned NLI model judges each one. The verdict comes from the strongest single passage." },
        { title: "Gold vs retrieved evidence", detail: "I ran the same verifier on the dataset's gold evidence and on what retrieval found. The gap shows how much accuracy is lost to retrieval alone." },
        { title: "Three retrieval profiles", detail: "I compared BM25, BM25 plus dense vectors, and BM25 plus a sentence transformer. The hybrid with the best recall gave slightly worse verdicts, so BM25 stayed the default." },
        { title: "Kept negative results", detail: "A retrained verifier got worse on both gold and retrieved evidence. A relevance gate cut false 'not enough info' calls but lowered macro-F1. Both are documented and left off." },
      ],
      metrics: [
        { value: "0.6728", label: "Verifier macro-F1 with gold evidence (650 FEVER + SciFact test claims)" },
        { value: "0.3887", label: "Verifier macro-F1 with BM25-retrieved evidence, same 650 claims" },
        { value: "0.5334", label: "BM25 recall@10, same 650 claims" },
        { value: "222 of 650", label: "Claims judged right with gold evidence but wrong with retrieved evidence" },
      ],
      measured: "Measured on a 650-claim test set from FEVER and SciFact on my own Mac, using the DistilRoBERTa verifier checkpoint. The app now serves a DeBERTa checkpoint by default; on its own 642-claim test split it scored 0.537 macro-F1.",
      limits: [
        "Retrieval is the bottleneck: moving from gold to retrieved evidence costs 0.2841 macro-F1.",
        "SciFact is much weaker than FEVER with retrieved evidence (macro-F1 0.1817 vs 0.4392), despite higher recall. That points to a verifier weakness on scientific claims.",
        "The LoRA explanation adapter is not production-grade, and Phi-3 QLoRA and DPO training are blocked because this Mac has no CUDA.",
      ],
    },
  },
  {
    slug: "murmur",
    title: "murmur",
    summary:
      "A voice memo app for iPhone, Mac and Watch that transcribes and searches on the device.",
    result: { value: "~7 ms", label: "typical search across 2K test memos" },
    technologies: ["Swift", "SwiftUI", "SQLite", "Go"],
    github: repo("murmur"),
    group: "more",
  },
  {
    slug: "localmindkit",
    title: "localmindkit",
    summary:
      "Searches the text in your screenshots and PDFs without sending anything online.",
    result: {
      value: "~1 ms",
      label: "typical search across 2K test documents",
    },
    technologies: ["Swift", "SwiftUI", "SQLite"],
    github: repo("localmindkit"),
    group: "more",
  },
  {
    slug: "jobsense",
    title: "jobsense",
    summary:
      "Tracks a job search: listings, match scores, applications and interview emails. Still in progress.",
    technologies: ["Python", "FastAPI", "Celery", "Next.js"],
    github: repo("jobsense"),
    group: "more",
  },
  {
    slug: "medledger",
    title: "medledger",
    summary:
      "A tamper-evident log of who opened health records. A coursework prototype.",
    result: { value: "3", label: "nodes keeping signed copies" },
    technologies: ["Python", "Flask", "AES-GCM"],
    github: repo("medledger"),
    group: "student",
  },
  {
    slug: "emosentry",
    title: "emosentry",
    summary: "Spots hateful tweets, reading emoji as words.",
    result: { value: "~92%", label: "accuracy on ~13K test tweets" },
    technologies: ["Python", "TensorFlow"],
    github: repo("emosentry"),
    group: "student",
  },
  {
    slug: "heartrisk",
    title: "heartrisk",
    summary:
      "Compares three models that predict heart disease from public patient data.",
    result: { value: "~0.88", label: "best AUC, on a 60-patient test set" },
    technologies: ["R", "XGBoost"],
    github: repo("heartrisk"),
    group: "student",
  },
  {
    slug: "vaxitrace",
    title: "vaxitrace",
    summary:
      "A web app for registering for COVID-19 vaccination in three cities.",
    technologies: ["PHP", "MySQL"],
    github: repo("vaxitrace"),
    group: "student",
  },
  {
    slug: "stockwise",
    title: "stockwise",
    summary: "A console program that records share trades and charts prices.",
    technologies: ["C++"],
    github: repo("stockwise"),
    group: "student",
  },
];

export const studiedProjects = projects.filter(hasCaseStudy);

export const findStudiedProject = (slug: string) =>
  studiedProjects.find((project) => project.slug === slug);
