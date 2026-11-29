import AsyncStorage from '@react-native-async-storage/async-storage';

import { useTodoStore } from '@/store/todo-store';
import { countActive, filterTodos } from '@/utils/filter';

const store = () => useTodoStore.getState();

beforeEach(() => {
  useTodoStore.setState({ todos: [], filter: 'all' });
});

describe('todo store', () => {
  it('adds a trimmed todo at the top and ignores empty titles', () => {
    store().addTodo('  first  ');
    store().addTodo('second');
    store().addTodo('   ');
    expect(store().todos.map((t) => t.title)).toEqual(['second', 'first']);
    expect(store().todos[0].completed).toBe(false);
  });

  it('toggles, updates and deletes', () => {
    store().addTodo('task');
    const id = store().todos[0].id;

    store().toggleTodo(id);
    expect(store().todos[0].completed).toBe(true);

    store().updateTodo(id, { title: 'renamed', note: 'memo' });
    expect(store().todos[0]).toMatchObject({ title: 'renamed', note: 'memo' });

    store().updateTodo(id, { title: '   ' });
    expect(store().todos[0].title).toBe('renamed');

    store().deleteTodo(id);
    expect(store().todos).toHaveLength(0);
  });

  it('clears completed todos only', () => {
    store().addTodo('a');
    store().addTodo('b');
    store().toggleTodo(store().todos[0].id);
    store().clearCompleted();
    expect(store().todos.map((t) => t.title)).toEqual(['a']);
  });

  it('persists to AsyncStorage', async () => {
    store().addTodo('saved');
    await new Promise((r) => setTimeout(r, 0));
    const raw = await AsyncStorage.getItem('todo-storage');
    expect(JSON.parse(raw!).state.todos[0].title).toBe('saved');
  });
});

describe('filter utils', () => {
  it('filters by status and counts active', () => {
    store().addTodo('a');
    store().addTodo('b');
    store().toggleTodo(store().todos[0].id);
    const todos = store().todos;
    expect(filterTodos(todos, 'all')).toHaveLength(2);
    expect(filterTodos(todos, 'active').map((t) => t.title)).toEqual(['a']);
    expect(filterTodos(todos, 'completed').map((t) => t.title)).toEqual(['b']);
    expect(countActive(todos)).toBe(1);
  });
});
