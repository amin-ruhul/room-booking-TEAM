# Performance Design: u1-walking-skeleton

Sources: `construction/u1-walking-skeleton/nfr-requirements/performance-requirements.md` and the other NFR requirement files in that folder, `construction/u1-walking-skeleton/functional-design/functional-spec.md`, `inception/contract-design/contract-summary.md`.

| Requirement | Design |
|---|---|
| NFR5.1 | The health route returns a constant dict with no I/O, so its cost is the framework overhead only. A backend test calls it 20 times through the test client and asserts the 95th-percentile time is under 300 ms. |
| NFR5.2 | The badge sends one request on mount; with the 5-second abort (reliability design) it leaves "Checking API" within 1 s when the API runs, and within 5 s at worst. |

No caching, pooling or async workers: nothing to cache and one process.
