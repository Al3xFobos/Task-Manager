import React, { useEffect, useState } from "react";
import { useKanbanStore } from "../../store/kanbanStore";

export function TaskModal({ taskId, onClose }) {
  const task = useKanbanStore((s) => s.tasks[taskId]);
  const updateTaskFields = useKanbanStore(
    (s) => s.updateTaskFields
  );
  const deleteTask = useKanbanStore((s) => s.deleteTask);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [deadlineInput, setDeadlineInput] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!task) return;
    setTitle(task.title || "");
    setDescription(task.description || "");
    setTagsInput(
      Array.isArray(task.tags) ? task.tags.join(", ") : ""
    );
    setDeadlineInput(task.deadline ? task.deadline.slice(0, 10) : "");
    requestAnimationFrame(() => setVisible(true));
  }, [task]);

  if (!task) return null;

  const handleSave = () => {
    const tags =
      tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean) || [];

    const deadline =
      deadlineInput && deadlineInput.length > 0
        ? new Date(deadlineInput).toISOString()
        : null;

    updateTaskFields(taskId, {
      title: title.trim() || "Untitled task",
      description,
      tags,
      deadline,
    });

    handleClose();
  };

  const handleDelete = () => {
    if (window.confirm("Удалить задачу?")) {
      deleteTask(taskId);
      handleClose();
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 180);
  };

  return (
    <div
      className="tm-modal-backdrop"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 0.18s ease",
      }}
      onClick={handleOverlayClick}
    >
      <div
        className="tm-modal"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "scale(1) translateY(0)" : "scale(0.97) translateY(6px)",
        }}
      >
        <div className="tm-modal-inner">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 10,
            }}
          >
            <h2 style={{ fontSize: 14, fontWeight: 600 }}>Edit task</h2>
            <button
              onClick={handleClose}
              className="tm-btn"
              style={{
                padding: "3px 8px",
                boxShadow: "none",
                fontSize: 11,
              }}
            >
              ✕
            </button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div>
              <label style={{ fontSize: 12 }}>Title</label>
              <input
                className="tm-input"
                style={{ marginTop: 4 }}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div>
              <label style={{ fontSize: 12 }}>Description</label>
              <textarea
                className="tm-input"
                style={{
                  marginTop: 4,
                  borderRadius: 16,
                  minHeight: 80,
                  resize: "vertical",
                }}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div>
              <label style={{ fontSize: 12 }}>Tags (через запятую)</label>
              <input
                className="tm-input"
                style={{ marginTop: 4 }}
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
              />
            </div>

            <div>
              <label style={{ fontSize: 12 }}>Deadline</label>
              <input
                type="date"
                className="tm-input"
                style={{ marginTop: 4 }}
                value={deadlineInput}
                onChange={(e) => setDeadlineInput(e.target.value)}
              />
            </div>
          </div>

          <div
            style={{
              marginTop: 14,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 8,
            }}
          >
            <button
              onClick={handleDelete}
              className="tm-btn"
              style={{
                background: "rgba(248, 113, 113, 0.16)",
                borderColor: "rgba(248, 113, 113, 0.45)",
              }}
            >
              Delete
            </button>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={handleClose} className="tm-btn">
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="tm-btn tm-btn-primary"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
