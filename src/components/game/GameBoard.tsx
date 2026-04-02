import { StyleSheet, View } from 'react-native';

import { Hole } from '@/components/game/Hole';
import type { HoleState } from '@/game/types/gameTypes';
import { palette } from '@/theme/palette';

type GameBoardProps = {
  holes: HoleState[];
  onHit: (holeId: number) => void;
};

export function GameBoard({ holes, onHit }: GameBoardProps) {
  return (
    <View style={styles.board}>
      <View style={styles.grid}>
        {holes.map((hole) => (
          <Hole key={hole.holeId} mole={hole.mole} onPress={() => onHit(hole.holeId)} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    backgroundColor: palette.board,
    borderRadius: 30,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    width: '100%',
  },
  grid: {
    columnGap: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 12,
  },
});
