import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Everything is stored on this tablet only. Nothing is sent to a server,
 * and Android backup is disabled in app.json so the journal never leaves the device.
 */
export const KEYS = {
  profile: 'compass.profile',
  pin: 'compass.parentPin',
  quests: 'compass.quests',
  journal: 'compass.journal',
  runs: 'compass.runs',
  lastBand: 'compass.lastBand',
} as const;

export async function load<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export async function save<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage failures should never crash the app; the in-memory state still works.
  }
}

export async function clearAll(): Promise<void> {
  await AsyncStorage.multiRemove(Object.values(KEYS));
}

export function newId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
