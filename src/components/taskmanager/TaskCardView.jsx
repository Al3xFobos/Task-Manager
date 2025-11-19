import React from "react";
import TaskItemCard from "./TaskItemCard";

export default function TaskCardView({ tasks, onEdit }) {
  if (tasks.length === 0) {
    return (
      <div
        className="tm-text-muted"
        style={{ textAlign: "center", marginTop: 16, fontSize: 13 }}
      >
        Нет задач под данный фильтр
      </div>
    );
  }

  return (
    <div className="tm-card-grid">
      {tasks.map((t) => (
        <TaskItemCard key={t.id} task={t} onEdit={onEdit} />
      ))}
    </div>
  );
}
