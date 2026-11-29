import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { Todo, TodoFilter } from '@/types/todo';

type TodoState = {
  todos: Todo[];
  filter: TodoFilter;
  addTodo: (title: string) => void;
  updateTodo: (id: string, changes: Partial<Pick<Todo, 'title' | 'note'>>) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  clearCompleted: () => void;
  setFilter: (filter: TodoFilter) => void;
};

const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const now = () => new Date().toISOString();

export const useTodoStore = create<TodoState>()(
  persist(
    (set) => ({
      todos: [],
      filter: 'all',

      addTodo: (title) => {
        const trimmed = title.trim();
        if (!trimmed) return;
        const ts = now();
        set((s) => ({
          todos: [{ id: newId(), title: trimmed, completed: false, createdAt: ts, updatedAt: ts }, ...s.todos],
        }));
      },

      updateTodo: (id, changes) =>
        set((s) => ({
          todos: s.todos.map((t) => {
            if (t.id !== id) return t;
            const title = changes.title !== undefined ? changes.title.trim() || t.title : t.title;
            return { ...t, ...changes, title, updatedAt: now() };
          }),
        })),

      toggleTodo: (id) =>
        set((s) => ({
          todos: s.todos.map((t) => (t.id === id ? { ...t, completed: !t.completed, updatedAt: now() } : t)),
        })),

      deleteTodo: (id) => set((s) => ({ todos: s.todos.filter((t) => t.id !== id) })),

      clearCompleted: () => set((s) => ({ todos: s.todos.filter((t) => !t.completed) })),

      setFilter: (filter) => set({ filter }),
    }),
    {
      name: 'todo-storage',
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
