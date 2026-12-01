import StatCards from "../components/StatCards";
import TaskTable from "../components/TaskTable";
import { tasks } from "../data/tasks";

export default function Dashboard() {
  return (
    <div>
      <StatCards tasks={tasks} />
      <TaskTable tasks={tasks} />
    </div>
  );
}