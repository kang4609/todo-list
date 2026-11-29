import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { useTodoStore } from '@/store/todo-store';
import { useColors } from '@/theme';

export default function EditTodoScreen() {
  const c = useColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const todo = useTodoStore((s) => s.todos.find((t) => t.id === id));
  const updateTodo = useTodoStore((s) => s.updateTodo);
  const deleteTodo = useTodoStore((s) => s.deleteTodo);

  const [title, setTitle] = useState(todo?.title ?? '');
  const [note, setNote] = useState(todo?.note ?? '');

  if (!todo) {
    return (
      <View style={[styles.container, { backgroundColor: c.background }]}>
        <Text style={{ color: c.subtle }}>할 일을 찾을 수 없습니다.</Text>
      </View>
    );
  }

  const canSave = title.trim().length > 0;

  const save = () => {
    if (!canSave) return;
    updateTodo(todo.id, { title, note: note.trim() || undefined });
    router.back();
  };

  const remove = () => {
    deleteTodo(todo.id);
    router.back();
  };

  const inputStyle = [styles.input, { color: c.text, backgroundColor: c.card, borderColor: c.border }];

  return (
    <ScrollView
      style={{ backgroundColor: c.background }}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled">
      <Text style={[styles.label, { color: c.subtle }]}>제목</Text>
      <TextInput value={title} onChangeText={setTitle} style={inputStyle} accessibilityLabel="제목" />

      <Text style={[styles.label, { color: c.subtle }]}>메모</Text>
      <TextInput
        value={note}
        onChangeText={setNote}
        placeholder="메모 (선택)"
        placeholderTextColor={c.subtle}
        multiline
        style={[inputStyle, styles.note]}
        accessibilityLabel="메모"
      />

      <Pressable
        onPress={save}
        disabled={!canSave}
        accessibilityRole="button"
        style={[styles.button, { backgroundColor: c.primary, opacity: canSave ? 1 : 0.4 }]}>
        <Text style={[styles.buttonText, { color: c.onPrimary }]}>저장</Text>
      </Pressable>

      <Pressable onPress={remove} accessibilityRole="button" style={styles.button}>
        <Text style={[styles.buttonText, { color: c.danger }]}>삭제</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 8, flexGrow: 1 },
  label: { fontSize: 13, fontWeight: '600', marginTop: 8 },
  input: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  note: { minHeight: 120, textAlignVertical: 'top' },
  button: { marginTop: 12, paddingVertical: 14, borderRadius: 10, alignItems: 'center' },
  buttonText: { fontSize: 16, fontWeight: '600' },
});
