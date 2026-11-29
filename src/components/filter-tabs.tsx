import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useColors } from '@/theme';
import type { TodoFilter } from '@/types/todo';

const OPTIONS: { value: TodoFilter; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'active', label: '진행중' },
  { value: 'completed', label: '완료' },
];

type Props = { value: TodoFilter; onChange: (f: TodoFilter) => void };

export function FilterTabs({ value, onChange }: Props) {
  const c = useColors();
  return (
    <View style={[styles.row, { backgroundColor: c.border }]} accessibilityRole="tablist">
      {OPTIONS.map((o) => {
        const selected = o.value === value;
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            style={[styles.tab, selected && { backgroundColor: c.card }]}>
            <Text style={[styles.label, { color: selected ? c.text : c.subtle }]}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', borderRadius: 10, padding: 3 },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: 8 },
  label: { fontSize: 14, fontWeight: '600' },
});
