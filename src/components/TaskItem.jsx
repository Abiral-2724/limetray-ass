import React, { useCallback } from "react";
import { Draggable } from "@hello-pangea/dnd";
import { useTaskContext } from "../context/TaskContext";

const TaskItem = React.memo(function TaskItem({ task, index }) {
  const { toggleTask, deleteTask } = useTaskContext();
  const toggle = useCallback(() => toggleTask(task.id), [task.id, toggleTask]);
  const remove = useCallback(() => deleteTask(task.id), [task.id, deleteTask]);

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          className={`task-item ${task.completed ? "done" : ""} ${snapshot.isDragging ? "dragging" : ""}`}
          data-p={task.priority}
          ref={provided.innerRef}
          {...provided.draggableProps}
          role="listitem"
        >
          {/* Grip handle — only dragHandleProps here */}
          <span className="grip" {...provided.dragHandleProps} aria-label="Drag to reorder">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="8.5" cy="6" r="1.5"/><circle cx="15.5" cy="6" r="1.5"/>
              <circle cx="8.5" cy="12" r="1.5"/><circle cx="15.5" cy="12" r="1.5"/>
              <circle cx="8.5" cy="18" r="1.5"/><circle cx="15.5" cy="18" r="1.5"/>
            </svg>
          </span>

          <button
            className={`check-btn ${task.completed ? "on" : ""}`}
            onClick={toggle}
            aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
          >
            {task.completed && (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            )}
          </button>

          <div className="task-body">
            <span className="task-text">{task.title}</span>
            <span className={`p-chip ${task.priority}`}>{task.priority}</span>
          </div>

          <button className="del-btn" onClick={remove} aria-label="Delete task">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      )}
    </Draggable>
  );
});

export default TaskItem;