import logging

from fastapi import APIRouter
from fastapi.testclient import TestClient

from roombooker.api import app

# Test-only routes that exercise the error layer; mounted outside /api/health.
extra_routes = APIRouter()


@extra_routes.get("/api/_test/validate")
def validate(count: int) -> dict:
    return {"count": count}


@extra_routes.get("/api/_test/boom")
def boom() -> dict:
    raise RuntimeError("boom")


app.include_router(extra_routes)

client = TestClient(app, raise_server_exceptions=False)


def test_unknown_route_gives_404_with_string_detail():
    response = client.get("/api/does-not-exist")

    assert response.status_code == 404
    assert response.json() == {"detail": "Not Found"}


def test_wrong_method_gives_405_with_string_detail():
    response = client.post("/api/health")

    assert response.status_code == 405
    assert isinstance(response.json()["detail"], str)


def test_validation_error_gives_422_with_one_string_detail():
    response = client.get("/api/_test/validate", params={"count": "abc"})

    assert response.status_code == 422
    body = response.json()
    assert list(body) == ["detail"]
    assert isinstance(body["detail"], str)
    assert "count" in body["detail"]


def test_unhandled_exception_gives_500_and_logs_trace(caplog):
    with caplog.at_level(logging.ERROR, logger="roombooker"):
        response = client.get("/api/_test/boom")

    assert response.status_code == 500
    assert response.json() == {"detail": "Internal server error"}
    records = [r for r in caplog.records if r.name == "roombooker"]
    assert records and records[0].exc_info is not None
