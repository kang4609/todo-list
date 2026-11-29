import { router } from 'expo-router';
import { FlatList, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useShallow } from 'zustand/react/shallow';

import { AddTodoInput } from '@/components/add-todo-input';
import { FilterTabs } from '@/components/filter-tabs';
import { TodoItem } from '@/components/todo-item';
import { useTodoStore } from '@/store/todo-store';
import { useColors } from '@/theme';
import { countActive, filterTodos } from '@/utils/filter';

const EMPTY_MESSAGE = {
  all: '할 일이 없습니다.\n위에서 새 할 일을 추가해 보세요.',
  active: '진행중인 할 일이 없습니다.',
  completed: '완료한 할 일이 없습니다.',
} as const;

export default function TodoListScreen() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { todos, filter, addTodo, toggleTodo, deleteTodo, clearCompleted, setFilter } = useTodoStore(
    useShallow((s) => ({
      todos: s.todos,
      filter: s.filter,
      addTodo: s.addTodo,
      toggleTodo: s.toggleTodo,
      deleteTodo: s.deleteTodo,
      clearCompleted: s.clearCompleted,
      setFilter: s.setFilter,
    })),
  );

  const visible = filterTodos(todos, filter);
  const active = countActive(todos);
  const hasCompleted = todos.length > active;

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: c.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.header}>
        <AddTodoInput onAdd={addTodo} />
        <FilterTabs value={filter} onChange={setFilter} />
      </View>

      <FlatList
        data={visible}
        keyExtractor={(t) => t.id}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <TodoItem
            todo={item}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onOpen={(id) => router.push({ pathname: '/todo/[id]', params: { id } })}
          />
        )}
        ListEmptyComponent={<Text style={[styles.empty, { color: c.subtle }]}>{EMPTY_MESSAGE[filter]}</Text>}
      />

      <View style={[
          styles.footer,
          { borderTopColor: c.border, backgroundColor: c.card, paddingBottom: Math.max(insets.bottom, 12) },
        ]}>
        <Text style={{ color: c.subtle }}>남은 할 일 {active}개</Text>
        {hasCompleted && (
          <Pressable onPress={clearCompleted} hitSlop={8} accessibilityRole="button">
            <Text style={{ color: c.danger, fontWeight: '500' }}>완료 항목 지우기</Text>
          </Pressable>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: { padding: 16, gap: 12 },
  list: { paddingHorizontal: 16, paddingBottom: 24, flexGrow: 1 },
  separator: { height: 8 },
  empty: { textAlign: 'center', marginTop: 48, fontSize: 15, lineHeight: 22 },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
});
