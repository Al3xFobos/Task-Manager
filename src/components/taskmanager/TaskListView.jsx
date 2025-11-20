import React, { useState } from "react";
import TaskItemRow from "./TaskItemRow";

export default function TaskListView({
  tasks,
  onEdit,
  onReorder,
  dragEnabled,
}) {
  const [draggingId, setDraggingId] = useState(null);

  const handleDragStart = (id) => {
    if (!dragEnabled) return;
    setDraggingId(id);
  };

  const handleDragEnter = (id) => {
    if (!dragEnabled) return;
    if (!draggingId || draggingId === id) return;
    onReorder(draggingId, id);
  };

  const handleDragEnd = () => {
    setDraggingId(null);
  };

  return (
    <div>
      <div className="tm-task-list-header">
        <div>Task</div>
        <div>Status</div>
        <div>Deadline</div>
        <div></div>
      </div>

      {tasks.length === 0 ? (
        <div
          className="tm-text-muted"
          style={{ textAlign: "center", marginTop: 16, fontSize: 13 }}
        >
          Нет задач под данный фильтр
        </div>
      ) : (
        <div>
          {tasks.map((t) => (
            <TaskItemRow
              key={t.id}
              task={t}
              onEdit={onEdit}
              draggable={dragEnabled}
              isDragging={draggingId === t.id}
              onDragStart={() => handleDragStart(t.id)}
              onDragEnter={() => handleDragEnter(t.id)}
              onDragEnd={handleDragEnd}
            />
          ))}
        </div>
      )}
    </div>
  );
}
