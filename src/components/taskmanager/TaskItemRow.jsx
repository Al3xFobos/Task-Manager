import React, { useEffect, useState } from "react";

const statusLabels = {
  todo: "To Do",
  "in-progress": "In Progress",
  done: "Done",
};

export default function TaskItemRow({
  task,
  onEdit,
  draggable,
  onDragStart,
  onDragEnter,
  onDragEnd,
  isDragging,
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 10);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={
        "tm-task-row " +
        (visible ? "tm-appear" : "tm-appear-hidden") +
        (isDragging ? " tm-row-dragging" : "")
      }
      onClick={() => onEdit(task.id)}
      draggable={draggable}
      onDragStart={(e) => {
        if (!draggable) return;
        e.dataTransfer.effectAllowed = "move";
        onDragStart && onDragStart();
      }}
      onDragEnter={(e) => {
        e.preventDefault();
        onDragEnter && onDragEnter();
      }}
      onDragOver={(e) => e.preventDefault()}
      onDragEnd={() => onDragEnd && onDragEnd()}
    >
      <div style={{ paddingRight: 8 }}>
        <div style={{ fontSize: 13, fontWeight: 500 }}>{task.title}</div>
        {task.description && (
          <div
            className="tm-text-muted"
            style={{
              fontSize: 11,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {task.description}
          </div>
        )}
      </div>

      <div>
        <span className="tm-status-pill">
          {statusLabels[task.status] || task.status}
        </span>
      </div>

      <div style={{ fontSize: 11 }}>
        {task.deadline ? task.deadline.slice(0, 10) : "—"}
      </div>

      <div
        style={{ textAlign: "right", fontSize: 12, cursor: "pointer" }}
        onClick={(e) => {
          e.stopPropagation();
          onEdit(task.id);
        }}
      >
        ✏️
      </div>
    </div>
  );
}
