"""The only module that talks to the database. Connections arrive in U2."""

import os
from pathlib import Path

DEFAULT_DB_PATH = Path(__file__).resolve().parent.parent / "roombooker.db"


def database_url() -> str:
    return os.environ.get("DATABASE_URL") or f"sqlite:///{DEFAULT_DB_PATH}"
