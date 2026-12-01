import { Task } from "../data/tasks";
import StatusPill from "./StatusPill";

export default function TaskTable({ rows }: { rows: Task[] }) {
  return (
    <div className="wrap">
      <table>
        <thead>
          <tr>
            <th>Task Title</th>
            <th>Project</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Priority</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr><td colSpan={5}>No tasks match these filters.</td></tr>
          )}
          {rows.map((t) => (
            <tr key={t.id}>
              <td>{t.title}</td>
              <td>
                <div className="proj">
                  <span className="dot" style={{ background: t.color }}>{t.project[0]}</span>
                  {t.project}
                </div>
              </td>
              <td>{t.day} Jan 2026</td>
              <td><StatusPill status={t.status} /></td>
              <td><span className={`pri ${t.priority}`}>{t.priority}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
