import { useEffect, useState } from "react";
import {
  authenticate, createTask, deleteTask, fetchTasks, getToken, getUsername,
  logout, updateTask, Priority, Status, Task,
} from "./api";
import "./styles/atlas.css";

const STATUS_LABEL: Record<Status, string> = {
  todo: "Хийх",
  in_progress: "Явагдаж буй",
  done: "Дууссан",
};
const PRIORITY_LABEL: Record<Priority, string> = { low: "Бага", medium: "Дунд", high: "Өндөр" };

const today = () => new Date().toISOString().slice(0, 10);
const isOverdue = (t: Task) => !!t.dueDate && t.dueDate < today() && t.status !== "done";

function Login({ onDone }: { onDone: () => void }) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setError("");
    setBusy(true);
    try {
      await authenticate(mode, username.trim(), password);
      onDone();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="login-wrap">
      <div className="login-card">
        <h1 className="logo">TaskFlow</h1>
        <p className="sub">
          {mode === "login" ? "Нэвтэрч даалгавруудаа үзнэ үү" : "Шинэ бүртгэл үүсгэх"}
        </p>
        <input
          placeholder="Хэрэглэгчийн нэр"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Нууц үг"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
        />
        {error && <div className="error">{error}</div>}
        <button className="btn btn-primary" onClick={submit} disabled={busy}>
          {mode === "login" ? "Нэвтрэх" : "Бүртгүүлэх"}
        </button>
        <button
          className="link"
          onClick={() => {
            setMode(mode === "login" ? "register" : "login");
            setError("");
          }}
        >
          {mode === "login" ? "Бүртгэлгүй юу? Бүртгүүлэх" : "Бүртгэлтэй юу? Нэвтрэх"}
        </button>
      </div>
    </div>
  );
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [modal, setModal] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<Status>("todo");
  const [priority, setPriority] = useState<Priority>("medium");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  const load = () => fetchTasks().then(setTasks).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const add = async () => {
    if (!title.trim()) {
      setError("Гарчиг оруулна уу");
      return;
    }
    try {
      await createTask({ title: title.trim(), description, status, priority, dueDate });
      setTitle("");
      setDescription("");
      setDueDate("");
      setStatus("todo");
      setPriority("medium");
      setError("");
      setModal(false);
      load();
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const counts = {
    all: tasks.length,
    todo: tasks.filter((t) => t.status === "todo").length,
    prog: tasks.filter((t) => t.status === "in_progress").length,
    done: tasks.filter((t) => t.status === "done").length,
    overdue: tasks.filter(isOverdue).length,
  };

  const sorted = [...tasks].sort((a, b) => b.id - a.id);
  const visible = showAll ? sorted : sorted.slice(0, 5);

  return (
    <div className="container">
      <header className="top">
        <div>
          <h1 className="hello">Сайн байна уу, {getUsername()} 👋</h1>
          <p className="sub">Таны үүсгэсэн болон танд хуваарилагдсан даалгавруудаа эндээс харна уу.</p>
        </div>
        <div className="actions">
          <button className="btn btn-primary" onClick={() => setModal(true)}>+ Шинэ даалгавар</button>
          <button className="btn btn-ghost" onClick={onLogout}>Гарах</button>
        </div>
      </header>

      <section className="stats">
        <div className="stat c-all"><span>Нийт</span><b>{counts.all}</b></div>
        <div className="stat c-todo"><span>Хийх (TODO)</span><b>{counts.todo}</b></div>
        <div className="stat c-prog"><span>Явагдаж буй</span><b>{counts.prog}</b></div>
        <div className="stat c-done"><span>Дууссан (DONE)</span><b>{counts.done}</b></div>
        <div className="stat c-over"><span>Хугацаа хэтэрсэн</span><b>{counts.overdue}</b></div>
      </section>

      <div className="list-head">
        <h2>Сүүлийн даалгаврууд</h2>
        {tasks.length > 5 && (
          <button className="link" onClick={() => setShowAll(!showAll)}>
            {showAll ? "Цөөлөх ←" : "Бүгдийг харах →"}
          </button>
        )}
      </div>

      <div className="list">
        {visible.length === 0 && (
          <div className="empty">Даалгавар алга байна. "+ Шинэ даалгавар" товчийг дарж эхнийхээ үүсгээрэй.</div>
        )}
        {visible.map((t) => (
          <div key={t.id} className={`item ${isOverdue(t) ? "overdue" : ""}`}>
            <div className="item-main">
              <div className="item-title">{t.title}</div>
              {t.description && <div className="item-desc">{t.description}</div>}
              <div className="item-meta">
                <span className={`pill p-${t.priority}`}>{PRIORITY_LABEL[t.priority]}</span>
                {t.dueDate && (
                  <span className={isOverdue(t) ? "due due-over" : "due"}>
                    📅 {t.dueDate}{isOverdue(t) ? " · хугацаа хэтэрсэн" : ""}
                  </span>
                )}
              </div>
            </div>
            <div className="item-side">
              <select
                className={`status st-${t.status}`}
                value={t.status}
                onChange={(e) => updateTask(t.id, { status: e.target.value as Status }).then(load)}
              >
                {Object.entries(STATUS_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
              <button className="btn btn-danger" onClick={() => deleteTask(t.id).then(load)}>Устгах</button>
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <div className="overlay" onClick={() => setModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Шинэ даалгавар</h2>
            <label>Гарчиг</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Жишээ: Тайлан бичих" />
            <label>Тайлбар</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
            <div className="grid3">
              <div>
                <label>Төлөв</label>
                <select value={status} onChange={(e) => setStatus(e.target.value as Status)}>
                  {Object.entries(STATUS_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </div>
              <div>
                <label>Ач холбогдол</label>
                <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
                  {Object.entries(PRIORITY_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </div>
              <div>
                <label>Хугацаа</label>
                <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
              </div>
            </div>
            {error && <div className="error">{error}</div>}
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setModal(false)}>Болих</button>
              <button className="btn btn-primary" onClick={add}>Хадгалах</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [authed, setAuthed] = useState(!!getToken());
  if (!authed) return <Login onDone={() => setAuthed(true)} />;
  return <Dashboard onLogout={() => { logout(); setAuthed(false); }} />;
}