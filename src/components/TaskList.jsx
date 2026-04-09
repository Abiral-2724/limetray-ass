import React, { useCallback } from "react";
import { DragDropContext, Droppable } from "@hello-pangea/dnd";
import { useTaskContext } from "../context/TaskContext";
import TaskItem from "./TaskItem";

const TaskList = React.memo(function TaskList() {
  const { filteredTasks, tasks, reorderTasks, filter } = useTaskContext();

  const onDragEnd = useCallback((result) => {
    if (!result.destination) return;
    const { source, destination } = result;
    if (source.index === destination.index) return;

    const all = [...tasks];
    const filtered = [...filteredTasks];
    const moved = filtered[source.index];
    const target = filtered[destination.index];
    const fromIdx = all.findIndex(t => t.id === moved.id);
    const toIdx   = all.findIndex(t => t.id === target.id);
    all.splice(fromIdx, 1);
    all.splice(toIdx, 0, moved);
    reorderTasks(all);
  }, [tasks, filteredTasks, reorderTasks]);

  const emptyMessages = {
    completed: { icon: "✦", head: "Nothing completed yet", sub: "Finish a task and it will appear here." },
    pending:   { icon: "◇", head: "All caught up!", sub: "No pending tasks — you're ahead of schedule." },
    all:       { icon: "◈", head: "Your canvas is blank", sub: "Add your first task above to get started." },
  };

  if (filteredTasks.length === 0) {
    const msg = emptyMessages[filter] || emptyMessages.all;
    return (
      <div className="empty-state">
        <div className="empty-icon">{msg.icon}</div>
        <p className="empty-head">{msg.head}</p>
        <p className="empty-sub">{msg.sub}</p>
      </div>
    );
  }

  return (
    <>
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="tasks">
          {(provided, snapshot) => (
            <div
              className={`task-list ${snapshot.isDraggingOver ? "over" : ""}`}
              ref={provided.innerRef}
              {...provided.droppableProps}
              role="list"
            >
              {filteredTasks.map((task, i) => (
                <TaskItem key={task.id} task={task} index={i} />
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
      {filteredTasks.length > 1 && (
        <p className="drag-hint">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/>
          </svg>
          Drag to reorder tasks
        </p>
      )}
    </>
  );
});

export default TaskList;