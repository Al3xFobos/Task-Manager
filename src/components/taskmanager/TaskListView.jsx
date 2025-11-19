import React from "react";
import TaskItemRow from "./TaskItemRow";

export default function TaskListView({ tasks, onEdit }) {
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
            <TaskItemRow key={t.id} task={t} onEdit={onEdit} />
          ))}
        </div>
      )}
    </div>
  );
}
