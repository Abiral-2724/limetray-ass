import React, { useEffect } from "react";
import { TaskProvider, useTaskContext } from "./context/TaskContext";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";
import "./index.css";

function AppInner() {
  const { theme } = useTaskContext();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div className="app-shell">
      <div className="app-card">
        <Header />
        <main className="app-main">
          <TaskForm />
          <FilterBar />
          <TaskList />
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <TaskProvider>
      <AppInner />
    </TaskProvider>
  );
}