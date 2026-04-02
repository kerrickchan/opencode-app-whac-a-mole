import { useEffect, useMemo, useReducer, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { CountdownOverlay } from '@/components/game/CountdownOverlay';
import { GameBoard } from '@/components/game/GameBoard';
import { GameHud } from '@/components/game/GameHud';
import { GAME_CONFIG, getDifficultyTier } from '@/game/config/gameConfig';
import { createMole } from '@/game/factory/moleFactory';
import { createInitialGameState, gameReducer } from '@/game/reducer/gameReducer';
import type { GameState, HoleState } from '@/game/types/gameTypes';
import { loadBestScore, saveBestScore } from '@/services/storageService';
import { palette } from '@/theme/palette';
import { pickRandomItem } from '@/utils/random';
import { getCountdownLabel, formatSeconds } from '@/utils/time';

const TIER_LABELS = {
  low: 'Low',
  mid: 'Mid',
  high: 'High',
} as const;

export function GameScreen() {
  const router = useRouter();
  const [state, dispatch] = useReducer(gameReducer, undefined, createInitialGameState);
  const stateRef = useRef<GameState>(state);
  const handledGameOverRef = useRef(false);

  stateRef.current = state;

  const tier = useMemo(() => getDifficultyTier(state.score), [state.score]);
  const tierConfig = GAME_CONFIG.scoreTiers[tier];

  useEffect(() => {
    dispatch({ type: 'START_COUNTDOWN', now: Date.now() });
  }, []);

  useEffect(() => {
    if (state.status !== 'countdown') {
      return undefined;
    }

    const intervalId = setInterval(() => {
      dispatch({ type: 'COUNTDOWN_TICK', now: Date.now() });
    }, GAME_CONFIG.timerTickMs);

    return () => clearInterval(intervalId);
  }, [state.status]);

  useEffect(() => {
    if (state.status !== 'playing') {
      return undefined;
    }

    const intervalId = setInterval(() => {
      const now = Date.now();
      dispatch({ type: 'TICK', now });
      dispatch({ type: 'EXPIRE_MOLES', now });
    }, GAME_CONFIG.timerTickMs);

    return () => clearInterval(intervalId);
  }, [state.status]);

  useEffect(() => {
    if (state.status !== 'playing') {
      return undefined;
    }

    const intervalId = setInterval(() => {
      const currentState = stateRef.current;

      if (currentState.status !== 'playing') {
        return;
      }

      const currentTier = getDifficultyTier(currentState.score);
      const currentTierConfig = GAME_CONFIG.scoreTiers[currentTier];
      const activeMoles = currentState.holes.filter((hole: HoleState) => hole.mole !== null).length;

      if (activeMoles >= currentTierConfig.maxActiveMoles) {
        return;
      }

      const emptyHoleIds = currentState.holes
        .filter((hole: HoleState) => hole.mole === null)
        .map((hole: HoleState) => hole.holeId);
      const nextHoleId = pickRandomItem(emptyHoleIds);

      if (nextHoleId === undefined) {
        return;
      }

      dispatch({
        type: 'SPAWN_MOLE',
        holeId: nextHoleId,
        mole: createMole({
          now: Date.now(),
          goldMoleChance: currentTierConfig.goldMoleChance,
          visibleMs: currentTierConfig.moleVisibleMs,
        }),
      });
    }, tierConfig.spawnIntervalMs);

    return () => clearInterval(intervalId);
  }, [state.status, tierConfig.spawnIntervalMs]);

  useEffect(() => {
    if (state.status !== 'gameOver' || handledGameOverRef.current) {
      return;
    }

    handledGameOverRef.current = true;

    void (async () => {
      try {
        const bestScore = await loadBestScore();

        if (state.score > bestScore) {
          await saveBestScore(state.score);
        }
      } catch (error) {
        // Best score persistence failed; proceed to result screen anyway.
        // Optionally log the error for debugging:
        // console.error('Failed to load/save best score', error);
      } finally {
        router.replace({
          pathname: '/result',
          params: { finalScore: String(state.score) },
        });
      }
    })();
  }, [router, state.score, state.status]);

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Stay sharp.</Text>
        <Text style={styles.subtitle}>Normal moles score 1. Gold moles score 3 and vanish faster.</Text>

        <GameHud score={state.score} timeLabel={formatSeconds(state.timeLeftMs)} tierLabel={TIER_LABELS[tier]} />

        <View style={styles.boardShell}>
          <GameBoard
            holes={state.holes}
            onHit={(holeId) => dispatch({ type: 'HIT_MOLE', holeId, now: Date.now() })}
          />
          {state.status === 'countdown' ? <CountdownOverlay label={getCountdownLabel(state.countdownRemainingMs)} /> : null}
        </View>

        <View style={styles.rulesCard}>
          <Text style={styles.rulesTitle}>Score Tiers</Text>
          <Text style={styles.rulesText}>0-9: one mole, slower board</Text>
          <Text style={styles.rulesText}>10-19: two moles, faster pace</Text>
          <Text style={styles.rulesText}>20+: three moles, shortest windows</Text>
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
    gap: 18,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  title: {
    color: palette.text,
    fontSize: 34,
    fontWeight: '900',
  },
  subtitle: {
    color: palette.textMuted,
    fontSize: 16,
    lineHeight: 24,
    marginTop: -6,
  },
  boardShell: {
    flex: 1,
    justifyContent: 'center',
    position: 'relative',
  },
  rulesCard: {
    backgroundColor: palette.panel,
    borderRadius: 24,
    padding: 18,
  },
  rulesTitle: {
    color: palette.warning,
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1.4,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  rulesText: {
    color: palette.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
});
