# ImpactHub

ImpactHub is a workspace for nonprofits and community organisations to manage the people and work behind their impact. The project is being built around volunteers, events, and impact reporting, with a Django API and a React web application.

## What is in the repository

```
impacthub/
├── backend/       Django project and API configuration
├── frontend/      Vite, React, and TypeScript application
└── requirements.txt
```

The frontend already includes Tailwind CSS, React Router, TanStack Query, and a shared Axios client. It currently shows a starter page while the product screens and API endpoints are developed.

## Getting started

### Prerequisites

- Python 3.11 or newer
- Node.js 20 or newer
- npm

### Backend

From the repository root, create and activate a virtual environment, then install the Python dependencies:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Apply Django's initial migrations and start the development server:

```powershell
cd backend
python manage.py migrate
python manage.py runserver
```

The API server will be available at `http://127.0.0.1:8000/`.

### Frontend

In a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Vite prints the local address when it starts, normally `http://localhost:5173/`.

Useful frontend commands:

```powershell
npm run build
npm run lint
```

## Configuration

For local development, Django currently uses its default SQLite database at `backend/db.sqlite3`.

The frontend Axios client reads `VITE_API_URL` when present and otherwise points to `http://localhost:8000/api`. Set it in `frontend/.env.local` if your API is served elsewhere:

```env
VITE_API_URL=http://localhost:8000/api
```

Do not commit real credentials, tokens, or local environment files. The repository ignores `.env` files and generated build outputs.

## Technology

- **Backend:** Django, Django REST Framework, PostgreSQL driver support
- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Client data and HTTP:** TanStack Query and Axios
- **Routing:** React Router

## Development notes

This is an early-stage application. The next pieces of work are the domain models and API endpoints for organisations, volunteers, events, and impact records, followed by the corresponding frontend flows.

If you add a dependency, update the relevant dependency file (`requirements.txt` for Python or `frontend/package.json` for JavaScript) and keep generated directories such as `node_modules` and `dist` out of version control.
