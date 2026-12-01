import { Status } from "../data/tasks";

export default function StatusPill({ status }: { status: Status }) {
  return <span className={`pill ${status.replace(" ", "")}`}>● {status}</span>;
}
