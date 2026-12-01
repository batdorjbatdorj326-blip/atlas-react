import { Status, STATUSES, Task } from "../data/tasks";

interface Props {
  tasks: Task[];
  active: Status | "";
  onSelect: (s: Status | "") => void;
}

export default function StatCards({ tasks, active, onSelect }: Props) {
  return (
    <div className="grid">
      {STATUSES.map((s) => (
        <div
          key={s}
          className={`card stat ${active === s ? "on" : ""}`}
          onClick={() => onSelect(active === s ? "" : s)}
        >
          <span>{s === "Complete" ? "Completed" : s}</span>
          <b>{tasks.filter((t) => t.status === s).length}</b>
        </div>
      ))}
    </div>
  );
}
