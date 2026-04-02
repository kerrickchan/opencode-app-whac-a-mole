import { Pressable, StyleSheet, Text, type PressableStateCallbackType } from 'react-native';

import { palette } from '@/theme/palette';

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
};

export function PrimaryButton({ label, onPress }: PrimaryButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }: PressableStateCallbackType) => [styles.button, pressed && styles.buttonPressed]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: palette.accent,
    borderRadius: 18,
    paddingHorizontal: 24,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.24,
    shadowRadius: 14,
  },
  buttonPressed: {
    backgroundColor: palette.accentStrong,
    transform: [{ scale: 0.98 }],
  },
  label: {
    color: '#081622',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
});
