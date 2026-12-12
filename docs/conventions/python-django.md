# Python and Django

Read this guide for Python, Django, REST API, persistence, or backend experiment
work under `apps/api/`.

- Use Python 3.12, uv, and the Ruff rules in `apps/api/pyproject.toml`. Add type
  hints to new Python interfaces and follow the existing Django app boundaries.
- Keep project configuration in `config/`. Put backend behavior in the
  responsible Django app. Keep DRF views focused on validating requests,
  calling application logic, and returning responses.
- Validate inputs at the API boundary. Use serializers for structured inputs
  where appropriate. Keep algorithm code independent of requests, responses,
  and database access when it can run as plain Python.
- Add models and migrations when a feature needs persistence. Django owns
  backend state. Keep the Next.js side focused on rendering and interaction.
- Test algorithm behavior with deterministic cases. Cover malformed inputs
  and response contracts when adding an API. The current health endpoint is a
  liveness response and has no database dependency.

From `apps/api`, use `uv run ruff check .`, `uv run ruff format --check .`,
and `uv run python manage.py check`. Run `uv run python manage.py test` when
adding or changing backend behavior.
