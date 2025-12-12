import { create } from "zustand";
import { persist } from "zustand/middleware";

export const usePlanner = create(
  persist(
    (set) => ({
      tasks: [],

      // Add a new task
      addTasks: (payload) =>
        set((state) => ({
          tasks: [...state.tasks, payload],
        })),

      // Delete a task by id
      deleteTasks: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),

      // Update task status by id
      updateStatus: (id, status) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, status } : task
          ),
        })),

      // Update task priority by id
      updatePriority: (id, priority) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, priority } : task
          ),
        })),

        deleteAllTasks: () =>
        set(() => ({
            tasks: []
        })),

    }),

    {
      name: "planner-storage", // stored in localStorage
    }
  )
);
