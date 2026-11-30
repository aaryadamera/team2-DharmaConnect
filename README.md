# DharmaConnect

Hackathon prototype with three independently developed applications:

- `frontend/` — React user and admin dashboards
- `backend/` — Java Spring Boot API, authentication, business logic, and PostgreSQL access
- `backendpython/` — Python FastAPI analytics and recommendation service

## Architecture

```text
React frontend
     |
     | REST / JSON
     v
Java Spring Boot backend --------> PostgreSQL
     |
     | Internal REST / JSON
     v
Python FastAPI analytics service
```

The frontend communicates with Java. Java owns the application database and calls Python when analytics or recommendations are needed. Python does not connect directly to PostgreSQL.

## Local development

Run each application independently in its own terminal. The ports and exact commands will be documented in each folder's README once the projects are initialized.

Suggested local ports:

- Frontend: `5173` (Vite)
- Java backend: `8080`
- Python backend: `8000`

## Team workflow

Work inside your assigned folder and coordinate API request/response formats through `docs/api-contracts.md`. Do not commit passwords, API keys, database credentials, `.env` files, build output, or dependency folders.

## Current status

This repository is a starter structure. Application source code and dependencies are to be initialized by the team.
