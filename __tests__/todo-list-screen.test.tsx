import { fireEvent, render, screen } from '@testing-library/react-native';

import TodoListScreen from '@/app/index';
import { useTodoStore } from '@/store/todo-store';

jest.mock('react-native-safe-area-context', () => ({ useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }) }));
jest.mock('expo-router', () => ({ router: { push: jest.fn() } }));

beforeEach(() => {
  useTodoStore.setState({ todos: [], filter: 'all' });
});

it('adds, completes, filters and deletes a todo', async () => {
  await render(<TodoListScreen />);
  expect(screen.getByText(/할 일이 없습니다/)).toBeTruthy();

  await fireEvent.changeText(screen.getByLabelText('새 할 일'), '우유 사기');
  await fireEvent.press(screen.getByLabelText('추가'));
  expect(screen.getByText('우유 사기')).toBeTruthy();
  expect(screen.getByText('남은 할 일 1개')).toBeTruthy();

  await fireEvent.press(screen.getByLabelText('우유 사기 완료'));
  expect(screen.getByText('남은 할 일 0개')).toBeTruthy();

  await fireEvent.press(screen.getByText('진행중'));
  expect(screen.queryByText('우유 사기')).toBeNull();

  await fireEvent.press(screen.getByText('완료'));
  expect(screen.getByText('우유 사기')).toBeTruthy();

  await fireEvent.press(screen.getByLabelText('우유 사기 삭제'));
  expect(screen.queryByText('우유 사기')).toBeNull();
});
