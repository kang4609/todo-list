import { useColorScheme } from 'react-native';

const light = {
  background: '#F5F6F8',
  card: '#FFFFFF',
  text: '#111827',
  subtle: '#6B7280',
  border: '#E5E7EB',
  primary: '#2563EB',
  onPrimary: '#FFFFFF',
  danger: '#DC2626',
};

const dark: typeof light = {
  background: '#0B0F14',
  card: '#161B22',
  text: '#F3F4F6',
  subtle: '#9CA3AF',
  border: '#2A313C',
  primary: '#3B82F6',
  onPrimary: '#FFFFFF',
  danger: '#F87171',
};

export type Colors = typeof light;

export function useColors(): Colors {
  return useColorScheme() === 'dark' ? dark : light;
}
