import { create } from "zustand";
import { persist } from "zustand/middleware";
import { nanoid } from "nanoid";

const initialState = {
  // tasks: { [id]: { id, title, description, tags, deadline, status, createdAt, updatedAt } }
  tasks: {},
};

export const useKanbanStore = create(
  persist(
    (set, get) => ({
      ...initialState,

      addTask: (status, title) => {
        const id = nanoid();
        const now = new Date().toISOString();

        const newTask = {
          id,
          title,
          description: "",
          tags: [],
          deadline: null,
          status, // "todo" | "in-progress" | "done"
          createdAt: now,
          updatedAt: now,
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

      resetAll: () => {
        set(initialState);
      },
    }),
    {
      name: "task-manager-store",
    }
  )
);
