import AsyncStorage from '@react-native-async-storage/async-storage';

const BEST_SCORE_KEY = 'best-score';

export async function loadBestScore(): Promise<number> {
  const value = await AsyncStorage.getItem(BEST_SCORE_KEY);

  if (!value) {
    return 0;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export async function saveBestScore(score: number): Promise<void> {
  await AsyncStorage.setItem(BEST_SCORE_KEY, String(score));
}
