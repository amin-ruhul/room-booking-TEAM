PYTHON := $(shell command -v python3.12 >/dev/null 2>&1 && echo python3.12 || echo python3)
VENV := backend/.venv

.PHONY: setup backend frontend test verify

setup:
	@$(PYTHON) -c 'import sys; sys.exit(0 if sys.version_info >= (3, 12) else 1)' || \
		{ echo "Python 3.12 or later is required; found: $$($(PYTHON) --version 2>&1)"; exit 1; }
	$(PYTHON) -m venv $(VENV)
	$(VENV)/bin/python -m pip install --upgrade pip
	$(VENV)/bin/python -m pip install -e 'backend[dev]'
	npm --prefix frontend install

backend:
	cd backend && .venv/bin/uvicorn roombooker.api:app --reload --port 8000 --no-access-log

frontend:
	npm --prefix frontend run dev

test:
	cd backend && .venv/bin/python -m pytest

verify:
	$(VENV)/bin/ruff check backend
	cd backend && .venv/bin/python -m pytest
	npm --prefix frontend test -- --run
	npm --prefix frontend run build
