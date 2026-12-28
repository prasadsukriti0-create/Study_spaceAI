import { useEffect, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

async function api(url, method = "GET", body) {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  if (!res.ok) throw new Error("Request failed");
  return res.json();
}

function Editor({ note, onSave, onDelete }) {
  const [title, setTitle] = useState(note.title);
  const [status, setStatus] = useState("");
  const editor = useEditor({
    extensions: [StarterKit],
    content: note.content,
    onUpdate: () => setStatus("Not saved"),
  });

  if (!editor) return null;

  async function save() {
    try {
      await onSave({ id: note.id, title, content: editor.getHTML() });
      setStatus("Saved");
    } catch {
      setStatus("Could not save. Is the backend running?");
    }
  }

  const button = "rounded border border-rule px-3 py-1";

  return (
    <div className="flex-1">
      <input
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          setStatus("Not saved");
        }}
        className="w-full bg-transparent text-3xl font-bold outline-none"
        aria-label="Note title"
      />
      <div className="my-3 flex flex-wrap gap-2">
        <button className={button} onClick={() => editor.chain().focus().toggleBold().run()}>Bold</button>
        <button className={button} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>Heading</button>
        <button className={button} onClick={() => editor.chain().focus().toggleBulletList().run()}>List</button>
        <button className={`${button} bg-marker`} onClick={save}>Save</button>
        <button className={button} onClick={() => onDelete(note.id)}>Delete</button>
        <span role="status" className="self-center text-sm">{status}</span>
      </div>
      <EditorContent editor={editor} className="editor rounded border border-rule bg-white p-4" />
    </div>
  );
}

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [error, setError] = useState("");
  const active = notes.find((n) => n.id === activeId);

  const fail = () => setError("Something went wrong. Check that the backend is running.");

  useEffect(() => {
    api("/api/notes").then(setNotes).catch(fail);
  }, []);

  async function addNote() {
    try {
      const note = await api("/api/notes", "POST", { title: "Untitled", content: "" });
      setNotes((old) => [note, ...old]);
      setActiveId(note.id);
    } catch {
      fail();
    }
  }

  async function saveNote(note) {
    const saved = await api(`/api/notes/${note.id}`, "PUT", note);
    setNotes((old) => old.map((n) => (n.id === saved.id ? saved : n)));
  }

  async function deleteNote(id) {
    if (!window.confirm("Delete this note?")) return;
    try {
      await api(`/api/notes/${id}`, "DELETE");
      setNotes((old) => old.filter((n) => n.id !== id));
    } catch {
      fail();
    }
  }

  return (
    <div className="flex flex-col gap-6 md:flex-row">
      <div className="md:w-48">
        <button onClick={addNote} className="mb-3 w-full rounded bg-marker px-3 py-2">New note</button>
        {notes.map((n) => (
          <button
            key={n.id}
            onClick={() => setActiveId(n.id)}
            className={`block w-full truncate rounded px-3 py-2 text-left ${n.id === activeId ? "bg-rule" : ""}`}
          >
            {n.title || "Untitled"}
          </button>
        ))}
        {error && <p role="alert" className="text-sm">{error}</p>}
      </div>
      {active ? (
        <Editor key={active.id} note={active} onSave={saveNote} onDelete={deleteNote} />
      ) : (
        <p>Choose a note or create a new one.</p>
      )}
    </div>
  );
}