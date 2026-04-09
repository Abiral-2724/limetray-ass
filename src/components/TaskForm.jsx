import React, { useState, useCallback } from "react";
import { useTaskContext } from "../context/TaskContext";

const TaskForm = React.memo(function TaskForm() {
  const { addTask } = useTaskContext();
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Task title cannot be empty.");
      setShake(true);
      setTimeout(() => setShake(false), 600);
      return;
    }
    const ok = addTask(title, priority);
    if (ok) { setTitle(""); setPriority("medium"); setError(""); }
  }, [title, priority, addTask]);

  const handleChange = useCallback((e) => {
    setTitle(e.target.value);
    if (e.target.value.trim()) setError("");
  }, []);

  return (
    <form className={`task-form ${shake ? "shake" : ""}`} onSubmit={handleSubmit} noValidate>
      <label className="form-label" htmlFor="task-input">Add a new task</label>
      <div className="form-row">
        <div className="input-wrap">
          <input
            id="task-input"
            className={`task-input ${error ? "err" : ""}`}
            type="text"
            placeholder="What needs to be done today?"
            value={title}
            onChange={handleChange}
            maxLength={120}
            aria-label="New task"
            aria-describedby={error ? "task-err" : undefined}
            autoComplete="off"
          />
          {error && <span id="task-err" className="err-msg" role="alert">⚠ {error}</span>}
        </div>
        <select
          className="prio-select"
          value={priority}
          onChange={e => setPriority(e.target.value)}
          aria-label="Priority"
        >
          <option value="low">🟢 Low</option>
          <option value="medium">🟡 Medium</option>
          <option value="high">🔴 High</option>
        </select>
        <button className="add-btn" type="submit" aria-label="Add task">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add Task
        </button>
      </div>
    </form>
  );
});

export default TaskForm;