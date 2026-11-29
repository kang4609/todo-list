import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useColors } from '@/theme';
import type { Todo } from '@/types/todo';

type Props = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onOpen: (id: string) => void;
};

export function TodoItem({ todo, onToggle, onDelete, onOpen }: Props) {
  const c = useColors();
  return (
    <View style={[styles.row, { backgroundColor: c.card, borderColor: c.border }]}>
      <Pressable
        onPress={() => onToggle(todo.id)}
        hitSlop={10}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: todo.completed }}
        accessibilityLabel={`${todo.title} 완료`}
        style={[
          styles.check,
          { borderColor: todo.completed ? c.primary : c.subtle },
          todo.completed && { backgroundColor: c.primary },
        ]}>
        {todo.completed && <Text style={[styles.checkMark, { color: c.onPrimary }]}>✓</Text>}
      </Pressable>

      <Pressable style={styles.body} onPress={() => onOpen(todo.id)} accessibilityRole="button">
        <Text
          numberOfLines={2}
          style={[
            styles.title,
            { color: todo.completed ? c.subtle : c.text },
            todo.completed && styles.done,
          ]}>
          {todo.title}
        </Text>
        {todo.note ? (
          <Text numberOfLines={1} style={[styles.note, { color: c.subtle }]}>
            {todo.note}
          </Text>
        ) : null}
      </Pressable>

      <Pressable
        onPress={() => onDelete(todo.id)}
        hitSlop={10}
        accessibilityRole="button"
        accessibilityLabel={`${todo.title} 삭제`}>
        <Text style={[styles.delete, { color: c.danger }]}>삭제</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
  },
  check: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: { fontSize: 14, fontWeight: '700' },
  body: { flex: 1 },
  title: { fontSize: 16 },
  done: { textDecorationLine: 'line-through' },
  note: { fontSize: 13, marginTop: 2 },
  delete: { fontSize: 14, fontWeight: '500' },
});
