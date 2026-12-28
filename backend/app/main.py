from fastapi import Depends, FastAPI, HTTPException
from pydantic import BaseModel
from sqlalchemy import text
from sqlalchemy.orm import Session

from .database import Base, engine, get_db
from .models import Note

Base.metadata.create_all(bind=engine)

app = FastAPI(title="StudySpace AI")


class NoteData(BaseModel):
    title: str = "Untitled"
    content: str = ""


def to_dict(note):
    return {"id": note.id, "title": note.title, "content": note.content}


def find_note(note_id, db):
    note = db.get(Note, note_id)
    if note is None:
        raise HTTPException(status_code=404, detail="Note not found")
    return note


@app.get("/api/health")
def health(db: Session = Depends(get_db)):
    db.execute(text("SELECT 1"))
    return {"status": "ok"}


@app.get("/api/notes")
def list_notes(db: Session = Depends(get_db)):
    return [to_dict(n) for n in db.query(Note).order_by(Note.id.desc())]


@app.post("/api/notes")
def create_note(data: NoteData, db: Session = Depends(get_db)):
    note = Note(title=data.title, content=data.content)
    db.add(note)
    db.commit()
    return to_dict(note)


@app.put("/api/notes/{note_id}")
def update_note(note_id: int, data: NoteData, db: Session = Depends(get_db)):
    note = find_note(note_id, db)
    note.title = data.title
    note.content = data.content
    db.commit()
    return to_dict(note)


@app.delete("/api/notes/{note_id}")
def delete_note(note_id: int, db: Session = Depends(get_db)):
    db.delete(find_note(note_id, db))
    db.commit()
    return {"deleted": note_id}