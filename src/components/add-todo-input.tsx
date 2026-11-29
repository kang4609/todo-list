import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { useColors } from '@/theme';

type Props = { onAdd: (title: string) => void };

export function AddTodoInput({ onAdd }: Props) {
  const c = useColors();
  const [text, setText] = useState('');
  const canAdd = text.trim().length > 0;

  const submit = () => {
    if (!canAdd) return;
    onAdd(text);
    setText('');
  };

  return (
    <View style={[styles.row, { backgroundColor: c.card, borderColor: c.border }]}>
      <TextInput
        value={text}
        onChangeText={setText}
        onSubmitEditing={submit}
        placeholder="할 일을 입력하세요"
        placeholderTextColor={c.subtle}
        returnKeyType="done"
        submitBehavior="submit"
        style={[styles.input, { color: c.text }]}
        accessibilityLabel="새 할 일"
      />
      <Pressable
        onPress={submit}
        disabled={!canAdd}
        accessibilityRole="button"
        accessibilityLabel="추가"
        style={[styles.button, { backgroundColor: c.primary, opacity: canAdd ? 1 : 0.4 }]}>
        <Text style={[styles.buttonText, { color: c.onPrimary }]}>추가</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    paddingLeft: 14,
    paddingRight: 6,
    paddingVertical: 6,
    gap: 8,
  },
  input: { flex: 1, fontSize: 16, paddingVertical: 8 },
  button: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8 },
  buttonText: { fontSize: 15, fontWeight: '600' },
});
