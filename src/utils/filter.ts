import type { Todo, TodoFilter } from '@/types/todo';

export function filterTodos(todos: Todo[], filter: TodoFilter): Todo[] {
  switch (filter) {
    case 'active':
      return todos.filter((t) => !t.completed);
    case 'completed':
      return todos.filter((t) => t.completed);
    default:
      return todos;
  }
}

export function countActive(todos: Todo[]): number {
  return todos.filter((t) => !t.completed).length;
}
