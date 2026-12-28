import { useEffect, useState } from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import Notes from "./Notes.jsx";

const sections = [
  { path: "/", name: "Notes", empty: "" },
  { path: "/documents", name: "Documents", empty: "PDF uploads come in a later phase." },
  { path: "/ask", name: "Ask AI", empty: "Questions about your PDFs come in a later phase." },
];

function useApiStatus() {
  const [status, setStatus] = useState("Checking the server…");
  useEffect(() => {
    fetch("/api/health")
      .then((r) => {
        if (!r.ok) throw new Error();
        setStatus("Server connected");
      })
      .catch(() => setStatus("Server offline. Start the backend and reload."));
  }, []);
  return status;
}

export default function App() {
  const status = useApiStatus();
  return (
    <div className="min-h-screen md:flex">
      <aside className="flex flex-col gap-4 border-b border-rule p-4 md:w-60 md:border-r md:border-b-0">
        <p className="text-lg font-semibold">StudySpace AI</p>
        <nav className="flex gap-1 md:flex-col">
          {sections.map((s) => (
            <NavLink
              key={s.path}
              to={s.path}
              end
              className={({ isActive }) => `rounded px-3 py-2 ${isActive ? "bg-marker" : "hover:bg-rule/50"}`}
            >
              {s.name}
            </NavLink>
          ))}
        </nav>
        <p role="status" className="text-sm opacity-70 md:mt-auto">{status}</p>
      </aside>
      <main className="flex-1 p-6 md:p-12">
        <Routes>
          {sections.map((s) => (
            <Route
              key={s.path}
              path={s.path}
              element={
                s.path === "/" ? (
                  <Notes />
                ) : (
                  <>
                    <h1 className="text-3xl font-bold">{s.name}</h1>
                    <p className="mt-3 max-w-prose">{s.empty}</p>
                  </>
                )
              }
            />
          ))}
        </Routes>
      </main>
    </div>
  );
}