import AsyncStorage from '@react-native-async-storage/async-storage';

const BEST_SCORE_KEY = 'best-score';

export async function loadBestScore(): Promise<number> {
  try {
    const value = await AsyncStorage.getItem(BEST_SCORE_KEY);

    if (!value) {
      return 0;
    }

    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  } catch (error) {
    // If storage access fails, fall back to a default best score.
    return 0;
  }
}

export async function saveBestScore(score: number): Promise<void> {
  try {
    await AsyncStorage.setItem(BEST_SCORE_KEY, String(score));
  } catch (error) {
    // Swallow storage write errors to avoid unhandled promise rejections.
    // Optionally, log the error for debugging:
    // console.error('Failed to save best score', error);
  }
}
