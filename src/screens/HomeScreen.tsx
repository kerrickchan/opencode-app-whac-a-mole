import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { PrimaryButton } from '@/components/common/PrimaryButton';
import { loadBestScore } from '@/services/storageService';
import { palette } from '@/theme/palette';

export function HomeScreen() {
  const router = useRouter();
  const [bestScore, setBestScore] = useState(0);

  useEffect(() => {
    void loadBestScore().then(setBestScore);
  }, []);

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>Pocket Arcade</Text>
          <Text style={styles.title}>Whac{`\n`}A Mole</Text>
          <Text style={styles.subtitle}>Gold moles are worth triple. The pace ramps up as your score climbs.</Text>
        </View>

        <View style={styles.scoreCard}>
          <Text style={styles.scoreLabel}>Best Score</Text>
          <Text style={styles.scoreValue}>{bestScore}</Text>
        </View>

        <View style={styles.footer}>
          <PrimaryButton label="Start Game" onPress={() => router.push('/game')} />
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
    backgroundColor: palette.panel,
    borderRadius: 32,
    padding: 24,
  },
  eyebrow: {
    color: palette.warning,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1.6,
    textTransform: 'uppercase',
  },
  title: {
    color: palette.text,
    fontSize: 52,
    fontWeight: '900',
    lineHeight: 52,
    marginTop: 14,
  },
  subtitle: {
    color: palette.textMuted,
    fontSize: 18,
    lineHeight: 26,
    marginTop: 18,
  },
  scoreCard: {
    alignItems: 'center',
    backgroundColor: palette.panelAlt,
    borderRadius: 28,
    paddingVertical: 30,
  },
  scoreLabel: {
    color: palette.textMuted,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  scoreValue: {
    color: palette.text,
    fontSize: 72,
    fontWeight: '900',
    marginTop: 8,
  },
  footer: {
    gap: 16,
  },
});
