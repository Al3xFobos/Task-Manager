import React, { useState } from "react";
import { useKanbanStore } from "../../store/kanbanStore";

export default function AddTaskPanel() {
  const addTask = useKanbanStore((s) => s.addTask);
  const updateTaskFields = useKanbanStore(
    (s) => s.updateTaskFields
  );

  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("todo");
  const [deadline, setDeadline] = useState("");

  const handleAdd = () => {
    if (!title.trim()) return;

    const beforeIds = Object.keys(
      useKanbanStore.getState().tasks || {}
    );

    addTask(status, title.trim());

    const afterTasks = useKanbanStore.getState().tasks || {};
    const afterIds = Object.keys(afterTasks);
    const newId = afterIds.find((id) => !beforeIds.includes(id));

    if (newId && deadline) {
      updateTaskFields(newId, {
        deadline: new Date(deadline).toISOString(),
      });
    }

    setTitle("");
    setStatus("todo");
    setDeadline("");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <h2 style={{ fontSize: 18, fontWeight: 600 }}>
        Добавить новую задачу
      </h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 10,
          alignItems: "center",
        }}
      >
        <div style={{ flex: 1, minWidth: 180 }}>
          <input
            className="tm-input"
            placeholder="Task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          />
        </div>

        <div style={{ width: 130 }}>
          <select
            className="tm-input"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div style={{ width: 140 }}>
          <input
            type="date"
            className="tm-input"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        </div>

        <div>
          <button
            onClick={handleAdd}
            className="tm-btn tm-btn-primary"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
