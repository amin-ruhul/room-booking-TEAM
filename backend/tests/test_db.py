from pathlib import Path

from roombooker import db

BACKEND_DIR = Path(__file__).resolve().parent.parent


def test_database_url_from_environment_else_sqlite_in_backend_folder(monkeypatch, tmp_path):
    monkeypatch.setenv("DATABASE_URL", "postgresql://user@db/roombooker")
    assert db.database_url() == "postgresql://user@db/roombooker"

    # Default is resolved from the package location, not the working directory.
    monkeypatch.delenv("DATABASE_URL")
    monkeypatch.chdir(tmp_path)
    assert db.database_url() == f"sqlite:///{BACKEND_DIR / 'roombooker.db'}"
