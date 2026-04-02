import { Pressable, StyleSheet, Text, View, type PressableStateCallbackType } from 'react-native';

import type { Mole } from '@/game/types/gameTypes';
import { palette } from '@/theme/palette';

type HoleProps = {
  mole: Mole | null;
  onPress: () => void;
  size: number;
};

export function Hole({ mole, onPress, size }: HoleProps) {
  const isGold = mole?.type === 'gold';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }: PressableStateCallbackType) => [styles.hole, { height: size, width: size }, pressed && styles.holePressed]}
    >
      <View style={styles.rim}>
        <View style={styles.innerHole}>
          {mole ? (
            <View style={[styles.mole, isGold ? styles.goldMole : styles.normalMole]}>
              <Text style={styles.moleFace}>{isGold ? '$_$' : '^_^'}</Text>
            </View>
          ) : (
            <View style={styles.emptyPocket} />
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hole: {
  },
  holePressed: {
    transform: [{ scale: 0.98 }],
  },
  rim: {
    alignItems: 'center',
    backgroundColor: palette.holeRim,
    borderRadius: 26,
    flex: 1,
    justifyContent: 'center',
    padding: 8,
  },
  innerHole: {
    alignItems: 'center',
    backgroundColor: palette.hole,
    borderRadius: 22,
    flex: 1,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    width: '100%',
  },
  emptyPocket: {
    backgroundColor: '#0d0421',
    borderRadius: 999,
    height: '38%',
    marginBottom: '14%',
    opacity: 0.7,
    width: '70%',
  },
  mole: {
    alignItems: 'center',
    borderRadius: 999,
    justifyContent: 'center',
    marginBottom: '10%',
    minHeight: '56%',
    width: '72%',
  },
  normalMole: {
    backgroundColor: palette.danger,
  },
  goldMole: {
    backgroundColor: palette.gold,
    borderColor: palette.goldDeep,
    borderWidth: 4,
  },
  moleFace: {
    color: '#280d00',
    fontSize: 18,
    fontWeight: '900',
  },
});
