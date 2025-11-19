import React, { useEffect, useState } from "react";

const statusText = {
  todo: "To Do",
  "in-progress": "In Progress",
  done: "Done",
};

export default function TaskItemCard({ task, onEdit }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 10);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className="tm-task-card"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(6px)",
      }}
      onClick={() => onEdit(task.id)}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 8,
          marginBottom: 4,
        }}
      >
        <div style={{ fontWeight: 500 }}>{task.title}</div>
        <span style={{ fontSize: 12, opacity: 0.7 }}>✏️</span>
      </div>

      {task.description && (
        <p
          className="tm-text-muted"
          style={{ fontSize: 12, marginBottom: 6 }}
        >
          {task.description}
        </p>
      )}

      {Array.isArray(task.tags) && task.tags.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {task.tags.map((t) => (
            <span key={t} className="tm-tag">
              {t}
            </span>
          ))}
        </div>
      )}

      <div
        className="tm-text-muted"
        style={{
          fontSize: 11,
          display: "flex",
          justifyContent: "space-between",
          marginTop: 6,
        }}
      >
        <span>{statusText[task.status] || task.status}</span>
        <span>{task.deadline ? task.deadline.slice(0, 10) : "—"}</span>
      </div>
    </div>
  );
}
