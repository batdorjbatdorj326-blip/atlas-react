import { useMemo, useState } from "react";
import { tasks, Status, Priority, STATUSES, PRIORITIES } from "../data/tasks";
import StatCards from "../components/StatCards";
import TaskTable from "../components/TaskTable";

export default function MyTasks() {
  const [status, setStatus] = useState<Status | "">("");
  const [priority, setPriority] = useState<Priority | "">("");
  const [query, setQuery] = useState("");

  const rows = useMemo(
    () =>
      tasks.filter(
        (t) =>
          (!status || t.status === status) &&
          (!priority || t.priority === priority) &&
          (t.title + t.project).toLowerCase().includes(query.toLowerCase())
      ),
    [status, priority, query]
  );

  return (
    <>
      <div className="head">
        <h1>My Tasks</h1>
        <button className="btn primary">+ Create New Task</button>
      </div>

      <div className="bar">
        <select value={status} onChange={(e) => setStatus(e.target.value as Status | "")}>
          <option value="">All Status</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select value={priority} onChange={(e) => setPriority(e.target.value as Priority | "")}>
          <option value="">All Priority</option>
          {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
        </select>
        <input
          placeholder="Search task / project"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <StatCards tasks={tasks} active={status} onSelect={setStatus} />
      <TaskTable rows={rows} />

      <div className="foot">
        <div className="pages">
          <button>‹</button><button className="cur">1</button><button>2</button><button>›</button>
        </div>
        <span>Total {tasks.length} tasks</span>
      </div>
    </>
  );
}
