export type Status = "To Do" | "In Progress" | "Complete" | "Overdue";
export type Priority = "High" | "Medium" | "Low";

export interface Task {
  id: number;
  title: string;
  project: string;
  color: string;
  day: number;
  status: Status;
  priority: Priority;
}

export const STATUSES: Status[] = ["To Do", "In Progress", "Complete", "Overdue"];
export const PRIORITIES: Priority[] = ["High", "Medium", "Low"];

export const tasks: Task[] = [
  { id: 1, title: "Design System Audit", project: "Amazon Dashboard", color: "#f59f00", day: 10, status: "Complete", priority: "High" },
  { id: 2, title: "Landing Page Copywriting", project: "Microsoft", color: "#2f9e44", day: 12, status: "Complete", priority: "High" },
  { id: 3, title: "Mobile App Redesign", project: "Apple", color: "#343a40", day: 14, status: "Complete", priority: "High" },
  { id: 4, title: "Key Metrics Layout", project: "Facebook Dashboard", color: "#1877f2", day: 16, status: "Overdue", priority: "Low" },
  { id: 5, title: "Wireframe v2 Upload", project: "Netflix", color: "#e50914", day: 17, status: "In Progress", priority: "Low" },
  { id: 6, title: "QA Testing", project: "Nvidia", color: "#76b900", day: 17, status: "In Progress", priority: "Low" },
  { id: 7, title: "Prototype Review", project: "Behance", color: "#1769ff", day: 18, status: "In Progress", priority: "Medium" },
  { id: 8, title: "Copywriting Review", project: "Google Dashboard", color: "#ea4335", day: 24, status: "To Do", priority: "Medium" },
  { id: 9, title: "UX Audit", project: "Grab Map App", color: "#00b14f", day: 25, status: "To Do", priority: "Medium" },
  { id: 10, title: "Review Landing Page", project: "Lego", color: "#d62828", day: 4, status: "Complete", priority: "Medium" },
];
