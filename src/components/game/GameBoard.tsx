import { useState } from 'react';
import { LayoutChangeEvent, StyleSheet, View } from 'react-native';

import { Hole } from '@/components/game/Hole';
import { GAME_CONFIG } from '@/game/config/gameConfig';
import type { HoleState } from '@/game/types/gameTypes';
import { palette } from '@/theme/palette';

const BOARD_PADDING = 16;
const GRID_GAP = 12;

type GameBoardProps = {
  holes: HoleState[];
  onHit: (holeId: number) => void;
};

export function GameBoard({ holes, onHit }: GameBoardProps) {
  const [boardWidth, setBoardWidth] = useState(0);
  const totalGapWidth = GRID_GAP * (GAME_CONFIG.boardColumns - 1);
  const holeSize = Math.max(
    0,
    (boardWidth - BOARD_PADDING * 2 - totalGapWidth) / GAME_CONFIG.boardColumns,
  );

  function handleBoardLayout(event: LayoutChangeEvent) {
    setBoardWidth(event.nativeEvent.layout.width);
  }

  return (
    <View style={styles.board} onLayout={handleBoardLayout}>
      <View style={styles.grid}>
        {holes.map((hole) => (
          <Hole key={hole.holeId} mole={hole.mole} onPress={() => onHit(hole.holeId)} size={holeSize} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    backgroundColor: palette.board,
    borderRadius: 30,
    padding: BOARD_PADDING,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    width: '100%',
  },
  grid: {
    columnGap: GRID_GAP,
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: GRID_GAP,
  },
});
