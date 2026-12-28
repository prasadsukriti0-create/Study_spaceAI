# StudySpace AI

A study workspace where you can create and save notes. PDF upload and AI questions are planned.

**Tech:** React, Vite, Tailwind CSS, Tiptap, FastAPI, SQLAlchemy, SQLite

## Run the backend (Windows)

```
cd backend
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python -m uvicorn app.main:app --reload
```

## Run the frontend (second terminal)

```
cd frontend
npm install
npm run dev
```

Open http://localhost:5173
