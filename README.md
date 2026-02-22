# 🩺 Consultation Management System

A full-stack consultation management platform built with Django REST Framework and React, with optional AI-powered consultation summary generation (Mock, OpenAI, or Gemini).

## ✨ Features

- ✅ RESTful API with Django REST Framework
- ✅ PostgreSQL integration for Docker-based runs
- ✅ React + Vite frontend with Ant Design UI
- ✅ Patient management (create, list, search)
- ✅ Consultation management (create, list, filter by patient/date)
- ✅ AI summary generation endpoint per consultation
- ✅ Pluggable AI provider strategy (`mock`, `openai`, `gemini`)
- ✅ Mandatory token authentication for all API endpoints
- ✅ User registration and login token endpoints
- ✅ Standardized API error response envelope
- ✅ OpenAPI schema + Swagger + ReDoc documentation
- ✅ Docker containerization (Postgres + Backend + Frontend)
- ✅ Backend test suite with `pytest`

## 🏗️ Architecture

```text
.
├── backend/
│   ├── apps/
│   │   ├── authentication/      # Register and token auth endpoints
│   │   ├── ai_integration/      # AI services and provider factory
│   │   ├── consultations/       # Consultation models, API, filters
│   │   └── patients/            # Patient models, API, filters
│   ├── config/
│   │   ├── settings/            # base/development/production settings
│   │   └── urls.py              # API routes and docs routes
│   ├── core/                    # Shared pagination and exception handling
│   ├── requirements/            # Python dependency files
│   ├── Dockerfile
│   └── manage.py
├── frontend/
│   ├── src/
│   │   ├── api/                 # Axios client config
│   │   ├── components/          # Reusable UI components
│   │   ├── pages/               # Patients and consultations pages
│   │   ├── services/            # API service wrappers
│   │   └── theme/               # Ant Design theme config
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── docker-compose.yml
└── README.md
```

## 📦 Prerequisites

- Docker and Docker Compose (recommended path)
- For local setup:
- Python `3.11+`
- Node.js `20+`
- npm `10+`

## 🚀 Installation

### Option 1: 🐳 Docker Setup (Recommended)

1. Set up environment files:

```bash
copy backend\.env.example backend\.env
copy frontend\.env.example frontend\.env
```

For macOS/Linux:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

2. Start all services:

```bash
docker compose up --build
```

This starts:

- PostgreSQL on `localhost:5432`
- Backend API on `http://localhost:8000`
- Frontend app on `http://localhost:5173`

Backend docs:

- Swagger: `http://localhost:8000/api/docs/`
- ReDoc: `http://localhost:8000/api/redoc/`
- Schema: `http://localhost:8000/api/schema/`

### Option 2: 💻 Local Setup

1. Backend setup:

```bash
cd backend
python -m venv .venv
```

Windows:

```bash
.venv\Scripts\activate
```

macOS/Linux:

```bash
source .venv/bin/activate
```

Install and run:

```bash
pip install -r requirements/dev.txt
copy .env.example .env
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
```

2. Frontend setup:

```bash
cd frontend
npm ci
copy .env.example .env
npm run dev
```

Frontend runs at `http://localhost:5173`.

## ⚙️ Configuration

### 🔧 Backend Environment (`backend/.env`)

```env
DEBUG=True
SECRET_KEY=change-me
ALLOWED_HOSTS=localhost,127.0.0.1
DATABASE_URL=sqlite:///db.sqlite3

OPENAI_API_KEY=your-key-here
OPENAI_MODEL=gpt-4o-mini

USE_MOCK_AI_SUMMARY=True
AI_SUMMARY_PROVIDER=openai

GEMINI_API_KEY=your-gemini-key-here
GEMINI_MODEL=gemini-1.5-flash-latest

CORS_ALLOWED_ORIGINS=http://localhost:5173
```

### 🌐 Frontend Environment (`frontend/.env`)

```env
VITE_API_URL=http://localhost:8000/api/v1
```

## 📡 API Documentation

### 🌍 Base URL

```text
http://localhost:8000/api/v1
```

### 🔐 Authentication

All API requests require token authentication:

```text
Authorization: Token <your_token>
```

Token endpoint:

```http
POST /api/v1/auth/token/
```

Register endpoint:

```http
POST /api/v1/auth/register/
```

Register request body:

```json
{
  "username": "new_user",
  "password": "StrongPass123!"
}
```

If you prefer admin-created users only, create one manually:

```bash
cd backend
python manage.py createsuperuser
```

### 🛣️ Endpoints

#### 👥 Patients

`GET /patients/`

Query params: `full_name`, `page`, `page_size`

`POST /patients/`

Request body:

```json
{
  "full_name": "Jane Doe",
  "date_of_birth": "1994-08-11",
  "email": "jane@example.com"
}
```

#### 🩺 Consultations

`GET /consultations/`

Query params: `patient`, `created_at_after`, `created_at_before`, `page`, `page_size`

`POST /consultations/`

Request body:

```json
{
  "patient": 1,
  "symptoms": "Persistent cough, sore throat, mild fever",
  "diagnosis": "Upper respiratory tract infection"
}
```

`POST /consultations/{id}/generate-summary/`

Example:

```bash
curl -X POST http://localhost:8000/api/v1/consultations/1/generate-summary/
```

### 📚 API Docs Routes

- `GET /api/docs/`
- `GET /api/redoc/`
- `GET /api/schema/`

### ❗ Error Response Format

All handled API errors use a consistent envelope:

```json
{
  "success": false,
  "error": {
    "code": "validation_error",
    "message": "{...}",
    "details": {
      "field": ["Error message"]
    }
  }
}
```

## 🧱 Data Model Summary

### 🧑 Patient

- `id`
- `full_name`
- `email` (unique)
- `date_of_birth`
- `age` (computed property)

### 📋 Consultation

- `id`
- `patient` (foreign key)
- `symptoms`
- `diagnosis`
- `ai_summary` (nullable until generated)
- `created_at`
- `updated_at`

## 🧪 Testing

Backend tests:

```bash
cd backend
pytest
```

Current test coverage includes:

- model behavior
- API view behavior
- AI integration services

## 🛠️ Scripts and Commands

### 🐳 Docker

- Start with rebuild:

```bash
docker compose up --build
```

- Stop services:

```bash
docker compose down
```

- Follow logs:

```bash
docker compose logs -f
```

### 🔙 Backend

- Run migrations:

```bash
python manage.py migrate
```

- Start dev server:

```bash
python manage.py runserver 0.0.0.0:8000
```

### 🎨 Frontend

- Start dev server:

```bash
npm run dev
```

- Production build:

```bash
npm run build
```

## 🐛 Troubleshooting

### Backend cannot connect to DB

- Verify `DATABASE_URL` is correct.
- For Docker mode, ensure `db` service is healthy.

### Frontend API requests fail

- Confirm `VITE_API_URL` points to `http://localhost:8000/api/v1`.
- Confirm backend is running and accessible.

### AI summary generation fails

- For local development, set `USE_MOCK_AI_SUMMARY=True`.
- For OpenAI/Gemini, verify API key and model env values.

### Unauthorized responses

- Generate a token via `/api/v1/auth/token/`.
- Send `Authorization: Token <token>` in request headers.

## 📝 Notes

- Backend uses page-number pagination with default `page_size=10`.
- Frontend stores token in `localStorage` under key `auth_token`.
- `docker-compose.yml` runs backend migrations automatically on startup.
