import { StyleSheet, Text, View } from 'react-native';

import { palette } from '@/theme/palette';

type CountdownOverlayProps = {
  label: string;
};

export function CountdownOverlay({ label }: CountdownOverlayProps) {
  return (
    <View pointerEvents="none" style={styles.overlay}>
      <Text style={styles.ready}>Get Ready</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    backgroundColor: 'rgba(11, 5, 26, 0.62)',
    borderRadius: 30,
    justifyContent: 'center',
  },
  ready: {
    color: palette.textMuted,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  label: {
    color: palette.text,
    fontSize: 84,
    fontWeight: '900',
    lineHeight: 92,
    marginTop: 10,
  },
});
