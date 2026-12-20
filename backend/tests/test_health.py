import statistics
import time

from fastapi.testclient import TestClient

from roombooker.api import app

client = TestClient(app)


def test_health_answers_ok():
    response = client.get("/api/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_health_p95_under_300_ms():
    durations = []
    for _ in range(20):
        start = time.perf_counter()
        response = client.get("/api/health")
        durations.append(time.perf_counter() - start)
        assert response.status_code == 200

    p95 = statistics.quantiles(durations, n=20)[-1]
    assert p95 < 0.3
