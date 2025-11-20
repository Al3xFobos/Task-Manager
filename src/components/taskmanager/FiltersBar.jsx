import React from "react";

export default function FiltersBar({
  statusFilter,
  onStatusChange,
  sortType,
  onSortChange,
  viewMode,
  onChangeView,
}) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 12,
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <select
          className="tm-input"
          style={{ width: 140 }}
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <option value="all">All statuses</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <select
          className="tm-input"
          style={{ width: 200 }}
          value={sortType}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="manual">Custom order (drag & drop)</option>
          <option value="createdDesc">Newest first</option>
          <option value="createdAsc">Oldest first</option>
          <option value="deadlineAsc">Deadline ↑</option>
          <option value="deadlineDesc">Deadline ↓</option>
          <option value="status">By status</option>
        </select>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <button
          className="tm-btn tm-btn-toggle"
          style={
            viewMode === "list"
              ? {
                  background: "var(--tm-accent-soft)",
                  borderColor: "var(--tm-accent-strong)",
                }
              : {}
          }
          onClick={() => onChangeView("list")}
        >
          List
        </button>
        <button
          className="tm-btn tm-btn-toggle"
          style={
            viewMode === "cards"
              ? {
                  background: "var(--tm-accent-soft)",
                  borderColor: "var(--tm-accent-strong)",
                }
              : {}
          }
          onClick={() => onChangeView("cards")}
        >
          Cards
        </button>
      </div>
    </div>
  );
}
