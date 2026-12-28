# StudySpace AI (Phase 1: scaffold)

## Backend (Python 3.10+)
 cd backend
 python -m venv. venv
 source .venv/bin/activate                              # Windows:  .venv\Scripts\activate
 pip install -r requirements.txt
 uvicorn app.main:app --reload                          # http://localhost:8000/docs

 ## Frontend (Node 20.19+ or 22.12+), in a second terminal
 cd frontend
 npm install 
 npm run dev                                            # http://localhost;5173

The sidebar footer shows whether the API and database are reachable.
