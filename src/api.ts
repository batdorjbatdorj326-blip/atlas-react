const BASE = "http://localhost:5000/api";

export type Status = "todo" | "in_progress" | "done";
export type Priority = "low" | "medium" | "high";

export interface Task {
  id: number;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  dueDate: string;
}

export const getToken = () => localStorage.getItem("atlas_token");
export const getUsername = () => localStorage.getItem("atlas_user");
export const logout = () => {
  localStorage.removeItem("atlas_token");
  localStorage.removeItem("atlas_user");
};

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(BASE + path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && token) {
    logout();
    window.location.reload();
  }
  if (!res.ok) throw new Error(data.error || "Алдаа гарлаа");
  return data as T;
}

export async function authenticate(mode: "login" | "register", username: string, password: string) {
  const data = await request<{ token: string; username: string }>(`/${mode}`, {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
  localStorage.setItem("atlas_token", data.token);
  localStorage.setItem("atlas_user", data.username);
  return data;
}

export const fetchTasks = () => request<Task[]>("/tasks");
export const createTask = (t: Omit<Task, "id">) =>
  request<Task>("/tasks", { method: "POST", body: JSON.stringify(t) });
export const updateTask = (id: number, patch: Partial<Task>) =>
  request<Task>(`/tasks/${id}`, { method: "PUT", body: JSON.stringify(patch) });
export const deleteTask = (id: number) => request(`/tasks/${id}`, { method: "DELETE" });