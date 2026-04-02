import { StyleSheet, Text, View } from 'react-native';

import { palette } from '@/theme/palette';

type GameHudProps = {
  score: number;
  timeLabel: string;
  tierLabel: string;
};

export function GameHud({ score, timeLabel, tierLabel }: GameHudProps) {
  return (
    <View style={styles.row}>
      <View style={styles.card}>
        <Text style={styles.kicker}>Score</Text>
        <Text style={styles.value}>{score}</Text>
      </View>
      <View style={styles.cardCenter}>
        <Text style={styles.kicker}>Heat</Text>
        <Text style={styles.tier}>{tierLabel}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.kicker}>Time</Text>
        <Text style={styles.value}>{timeLabel}</Text>
      </View>
    </View>
  );
}

const cardBase = {
  backgroundColor: palette.panel,
  borderRadius: 20,
  paddingHorizontal: 16,
  paddingVertical: 14,
} as const;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  card: {
    ...cardBase,
    flex: 1,
  },
  cardCenter: {
    ...cardBase,
    alignItems: 'center',
    flex: 0.9,
  },
  kicker: {
    color: palette.textMuted,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  value: {
    color: palette.text,
    fontSize: 28,
    fontWeight: '900',
    marginTop: 4,
  },
  tier: {
    color: palette.warning,
    fontSize: 22,
    fontWeight: '900',
    marginTop: 6,
    textTransform: 'uppercase',
  },
});
