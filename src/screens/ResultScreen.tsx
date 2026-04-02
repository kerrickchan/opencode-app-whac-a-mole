import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { PrimaryButton } from '@/components/common/PrimaryButton';
import { loadBestScore } from '@/services/storageService';
import { palette } from '@/theme/palette';

export function ResultScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ finalScore?: string }>();
  const [bestScore, setBestScore] = useState(0);

  const finalScore = useMemo(() => {
    const parsed = Number(params.finalScore ?? '0');
    return Number.isFinite(parsed) ? parsed : 0;
  }, [params.finalScore]);

  useEffect(() => {
    void loadBestScore().then(setBestScore);
  }, []);

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>{finalScore >= bestScore && finalScore > 0 ? 'New Best' : 'Round Complete'}</Text>
          <Text style={styles.title}>{finalScore}</Text>
          <Text style={styles.caption}>Final score</Text>
        </View>

        <View style={styles.statsCard}>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Best Score</Text>
            <Text style={styles.statValue}>{bestScore}</Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Gold Bonus</Text>
            <Text style={styles.statValue}>x3</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <PrimaryButton label="Play Again" onPress={() => router.replace('/game')} />
          <PrimaryButton label="Back Home" onPress={() => router.replace('/')} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: palette.backgroundBottom,
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  hero: {
    alignItems: 'center',
    backgroundColor: palette.panel,
    borderRadius: 34,
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  eyebrow: {
    color: palette.warning,
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1.8,
    textTransform: 'uppercase',
  },
  title: {
    color: palette.text,
    fontSize: 88,
    fontWeight: '900',
    marginTop: 10,
  },
  caption: {
    color: palette.textMuted,
    fontSize: 18,
    marginTop: 4,
  },
  statsCard: {
    backgroundColor: palette.panelAlt,
    borderRadius: 26,
    gap: 18,
    padding: 22,
  },
  statRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statLabel: {
    color: palette.textMuted,
    fontSize: 18,
    fontWeight: '700',
  },
  statValue: {
    color: palette.text,
    fontSize: 28,
    fontWeight: '900',
  },
  actions: {
    gap: 14,
  },
});
