import React, {
  useState,
  useMemo,
  useEffect,
  useRef,
} from "react";
import { useKanbanStore } from "../../store/kanbanStore";

import Logo from "../Logo";
import AddTaskPanel from "./AddTaskPanel";
import FiltersBar from "./FiltersBar";
import TaskListView from "./TaskListView";
import TaskCardView from "./TaskCardView";
import { TaskModal } from "./TaskModal";

export default function TaskManager() {
  const tasks = useKanbanStore((s) => s.tasks || {});
  const reorderTask = useKanbanStore((s) => s.reorderTask);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortType, setSortType] = useState("manual");
  const [viewMode, setViewMode] = useState("list");
  const [activeTaskId, setActiveTaskId] = useState(null);

  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    try {
      return localStorage.getItem("tm-theme") || "dark";
    } catch {
      return "dark";
    }
  });

  const pageSize = 10;
  const [page, setPage] = useState(1);

  // тема на <html>
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", theme);
    }
    try {
      localStorage.setItem("tm-theme", theme);
    } catch {}
  }, [theme]);

  // параллакс фон
  const parallaxRef = useRef(null);
  useEffect(() => {
    const handleMove = (e) => {
      const x = (window.innerWidth / 2 - e.clientX) * 0.008;
      const y = (window.innerHeight / 2 - e.clientY) * 0.008;
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translate(${x}px, ${y}px) scale(1.03)`;
      }
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const orderedTasks = useMemo(() => {
    const arr = Object.values(tasks || {});

    let filtered = arr.filter((t) =>
      statusFilter === "all" ? true : t.status === statusFilter
    );

    const q = searchTerm.trim().toLowerCase();
    if (q) {
      filtered = filtered.filter((t) => {
        const tagsStr = Array.isArray(t.tags) ? t.tags.join(" ") : "";
        return (
          (t.title || "").toLowerCase().includes(q) ||
          (t.description || "").toLowerCase().includes(q) ||
          tagsStr.toLowerCase().includes(q)
        );
      });
    }

    // сортировка
    switch (sortType) {
      case "manual": {
        filtered.sort((a, b) => {
          const aOrder =
            typeof a.order === "number"
              ? a.order
              : new Date(a.createdAt || 0).getTime();
          const bOrder =
            typeof b.order === "number"
              ? b.order
              : new Date(b.createdAt || 0).getTime();
          return aOrder - bOrder;
        });
        break;
      }
      case "createdAsc":
        filtered.sort(
          (a, b) =>
            new Date(a.createdAt).getTime() -
            new Date(b.createdAt).getTime()
        );
        break;
      case "createdDesc":
        filtered.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
        );
        break;
      case "deadlineAsc":
        filtered.sort((a, b) => {
          if (!a.deadline && !b.deadline) return 0;
          if (!a.deadline) return 1;
          if (!b.deadline) return -1;
          return (
            new Date(a.deadline).getTime() -
            new Date(b.deadline).getTime()
          );
        });
        break;
      case "deadlineDesc":
        filtered.sort((a, b) => {
          if (!a.deadline && !b.deadline) return 0;
          if (!a.deadline) return 1;
          if (!b.deadline) return -1;
          return (
            new Date(b.deadline).getTime() -
            new Date(a.deadline).getTime()
          );
        });
        break;
      case "status":
        filtered.sort((a, b) =>
          (a.status || "").localeCompare(b.status || "")
        );
        break;
      default:
        break;
    }

    return filtered;
  }, [tasks, searchTerm, statusFilter, sortType]);

  const visibleTasks = useMemo(
    () => orderedTasks.slice(0, page * pageSize),
    [orderedTasks, page]
  );
  const hasMore = visibleTasks.length < orderedTasks.length;

  useEffect(() => {
    setPage(1);
  }, [searchTerm, statusFilter, sortType]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const handleReorder = (sourceId, targetId) => {
    if (!sourceId || !targetId || sourceId === targetId) return;
    reorderTask(sourceId, targetId);
  };

  const dragEnabled = viewMode === "list" && sortType === "manual";

  return (
    <div className="tm-root">
      <div className="tm-parallax" ref={parallaxRef} />

      <div className="tm-shell">
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "16px",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "4px",
              }}
            >
              <Logo />
              <h1
                className={theme === "dark" ? "tm-title-glow" : ""}
              >
                Task Manager
              </h1>
            </div>
            <p
              className="tm-text-muted"
              style={{ fontSize: "14px" }}
            >
              Добавляй задачи, сортируй, фильтруй, перетаскивай и
              переключай режимы отображения
            </p>
          </div>
          <button
            onClick={toggleTheme}
            className="tm-btn"
            style={{ minWidth: 90 }}
          >
            {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>

        {/* Глобальный поиск */}
        <div className="tm-glass" style={{ padding: "10px 14px" }}>
          <input
            className="tm-input"
            placeholder="Поиск по задачам, описанию и тегам..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Панель добавления */}
        <div className="tm-glass" style={{ padding: "16px 18px" }}>
          <AddTaskPanel />
        </div>

        {/* Фильтры */}
        <FiltersBar
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          sortType={sortType}
          onSortChange={setSortType}
          viewMode={viewMode}
          onChangeView={setViewMode}
        />

        {/* Основная панель задач */}
        <div className="tm-glass tm-tasks-panel">
          {viewMode === "list" ? (
            <TaskListView
              tasks={visibleTasks}
              onEdit={setActiveTaskId}
              onReorder={handleReorder}
              dragEnabled={dragEnabled}
            />
          ) : (
            <TaskCardView
              tasks={visibleTasks}
              onEdit={setActiveTaskId}
            />
          )}

          {hasMore && (
            <div style={{ textAlign: "center", marginTop: 12 }}>
              <button
                onClick={() => setPage((p) => p + 1)}
                className="tm-btn"
              >
                Load more
              </button>
            </div>
          )}

          {!hasMore && orderedTasks.length > 0 && (
            <p
              className="tm-text-muted"
              style={{
                fontSize: 11,
                textAlign: "center",
                marginTop: 10,
              }}
            >
              Все задачи загружены
            </p>
          )}
        </div>
      </div>

      {activeTaskId && (
        <TaskModal
          taskId={activeTaskId}
          onClose={() => setActiveTaskId(null)}
        />
      )}
    </div>
  );
}
