import { create } from "zustand";
import { persist } from "zustand/middleware";
import { nanoid } from "nanoid";

const initialState = {
  // tasks: { [id]: { id, title, description, tags, deadline, status, createdAt, updatedAt, order } }
  tasks: {},
};

export const useKanbanStore = create(
  persist(
    (set, get) => ({
      ...initialState,

      addTask: (status, title) => {
        const id = nanoid();
        const now = new Date().toISOString();

        const tasks = get().tasks || {};
        const count = Object.keys(tasks).length;
        const maxOrder =
          count === 0
            ? 0
            : Math.max(
                ...Object.values(tasks).map((t) =>
                  typeof t.order === "number" ? t.order : 0
                )
              );

        const newTask = {
          id,
          title,
          description: "",
          tags: [],
          deadline: null,
          status, // "todo" | "in-progress" | "done"
          createdAt: now,
          updatedAt: now,
          order: maxOrder + 1,
        };

        set((state) => ({
          tasks: {
            ...state.tasks,
            [id]: newTask,
          },
        }));
      },

      updateTaskFields: (taskId, fields) => {
        set((state) => {
          const task = state.tasks[taskId];
          if (!task) return state;

          const updatedTask = {
            ...task,
            ...fields,
            updatedAt: new Date().toISOString(),
          };

          return {
            ...state,
            tasks: {
              ...state.tasks,
              [taskId]: updatedTask,
            },
          };
        });
      },

      deleteTask: (taskId) => {
        set((state) => {
          if (!state.tasks[taskId]) return state;
          const newTasks = { ...state.tasks };
          delete newTasks[taskId];
          return { ...state, tasks: newTasks };
        });
      },

      // Drag & Drop reorder: sourceId перетаскиваем на позицию targetId
      reorderTask: (sourceId, targetId) => {
        set((state) => {
          const tasksObj = state.tasks || {};
          const arr = Object.values(tasksObj);
          if (!tasksObj[sourceId] || !tasksObj[targetId]) return state;

          // Сортируем по order (если нет, по createdAt) и получаем массив id
          const sorted = [...arr].sort((a, b) => {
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

          const ids = sorted.map((t) => t.id);
          const from = ids.indexOf(sourceId);
          const to = ids.indexOf(targetId);
          if (from === -1 || to === -1 || from === to) return state;

          // Перемещаем элемент
          const moved = ids.splice(from, 1)[0];
          ids.splice(to, 0, moved);

          // Переназначаем order
          const newTasks = { ...tasksObj };
          ids.forEach((id, index) => {
            newTasks[id] = {
              ...newTasks[id],
              order: index,
            };
          });

          return { ...state, tasks: newTasks };
        });
      },

      resetAll: () => {
        set(initialState);
      },
    }),
    {
      name: "task-manager-store",
    }
  )
);
