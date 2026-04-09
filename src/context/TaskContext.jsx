import React, {
  createContext,
  useContext,
  useCallback,
  useMemo,
} from "react";
import { v4 as uuidv4 } from "uuid";
import useLocalStorage from "../hooks/useLocalStorage";

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useLocalStorage("tm_tasks", []);
  const [filter, setFilter] = useLocalStorage("tm_filter", "all");
  const [theme, setTheme] = useLocalStorage("tm_theme", "dark");

  // Add task with validation (empty check done in component too)
  const addTask = useCallback((title, priority = "medium") => {
    const trimmed = title.trim();
    if (!trimmed) return false;
    setTasks((prev) => [
      {
        id: uuidv4(),
        title: trimmed,
        completed: false,
        priority,
        createdAt: Date.now(),
      },
      ...prev,
    ]);
    return true;
  }, [setTasks]);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, [setTasks]);

  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, [setTasks]);

  const reorderTasks = useCallback((newList) => {
    setTasks(newList);
  }, [setTasks]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, [setTheme]);

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case "completed":
        return tasks.filter((t) => t.completed);
      case "pending":
        return tasks.filter((t) => !t.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    pending: tasks.filter((t) => !t.completed).length,
  }), [tasks]);

  const value = useMemo(
    () => ({
      tasks,
      filteredTasks,
      filter,
      setFilter,
      theme,
      toggleTheme,
      addTask,
      deleteTask,
      toggleTask,
      reorderTasks,
      stats,
    }),
    [tasks, filteredTasks, filter, setFilter, theme, toggleTheme, addTask, deleteTask, toggleTask, reorderTasks, stats]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTaskContext() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTaskContext must be used inside TaskProvider");
  return ctx;
}