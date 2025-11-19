import React, { useEffect, useState } from "react";

const statusLabels = {
  todo: "To Do",
  "in-progress": "In Progress",
  done: "Done",
};

export default function TaskItemRow({ task, onEdit }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 10);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className="tm-task-row"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(4px)",
      }}
      onClick={() => onEdit(task.id)}
    >
      <div style={{ paddingRight: 8 }}>
        <div style={{ fontSize: 13, fontWeight: 500 }}>{task.title}</div>
        {task.description && (
          <div
            className="tm-text-muted"
            style={{ fontSize: 11, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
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
