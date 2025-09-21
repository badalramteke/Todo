const STORAGE_KEY = "todos";

export function readTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.tasks)) return parsed.tasks;
    if (Array.isArray(parsed)) return parsed; // legacy shape
    return [];
  } catch {
    return [];
  }
}

export function writeTodos(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ tasks }));
  } catch {
    // ignore
  }
}

export function generateId() {
  return (typeof crypto !== "undefined" && crypto.randomUUID)
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
