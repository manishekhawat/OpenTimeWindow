import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AppState } from 'react-native';
import { ageOn, BAND_ORDER, bandForAge, effectiveBand } from './age';
import { clearAll, KEYS, load, save } from './storage';
import { BandId, JournalEntry, Profile, QuestCompletion, ScenarioRun } from './types';

interface AppValue {
  loaded: boolean;
  profile: Profile | null;
  age: number | null;
  naturalBand: BandId | null;
  band: BandId | null;
  quests: QuestCompletion[];
  journal: JournalEntry[];
  runs: ScenarioRun[];
  levelUp: BandId | null;
  dismissLevelUp: () => void;
  completeOnboarding: (profile: Profile, pin: string | null) => Promise<void>;
  completeQuest: (c: QuestCompletion) => void;
  uncompleteQuest: (questId: string) => void;
  addJournal: (e: JournalEntry) => void;
  deleteJournal: (id: string) => void;
  recordRun: (r: ScenarioRun) => void;
  checkPin: (pin: string) => boolean;
  setBandOverride: (band: BandId | null) => void;
  resetApp: () => Promise<void>;
}

const Ctx = createContext<AppValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [loaded, setLoaded] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [pin, setPin] = useState<string | null>(null);
  const [quests, setQuests] = useState<QuestCompletion[]>([]);
  const [journal, setJournal] = useState<JournalEntry[]>([]);
  const [runs, setRuns] = useState<ScenarioRun[]>([]);
  const [lastBand, setLastBand] = useState<BandId | null>(null);
  const [levelUp, setLevelUp] = useState<BandId | null>(null);
  // "Today" is refreshed whenever the app comes back to the foreground, so bands change on the birthday.
  const [today, setToday] = useState(() => new Date());

  useEffect(() => {
    (async () => {
      setProfile(await load<Profile | null>(KEYS.profile, null));
      setPin(await load<string | null>(KEYS.pin, null));
      setQuests(await load<QuestCompletion[]>(KEYS.quests, []));
      setJournal(await load<JournalEntry[]>(KEYS.journal, []));
      setRuns(await load<ScenarioRun[]>(KEYS.runs, []));
      setLastBand(await load<BandId | null>(KEYS.lastBand, null));
      setLoaded(true);
    })();
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') setToday(new Date());
    });
    return () => sub.remove();
  }, []);

  const age = profile ? ageOn(profile.dob, today) : null;
  const naturalBand = age !== null ? bandForAge(age) : null;
  const band = profile && naturalBand && age !== null ? effectiveBand(naturalBand, profile.bandOverride, age) : null;

  // Show a level-up moment when the teen moves into a higher band.
  useEffect(() => {
    if (!loaded || !band) return;
    if (lastBand === null) {
      setLastBand(band);
      save(KEYS.lastBand, band);
    } else if (BAND_ORDER.indexOf(band) > BAND_ORDER.indexOf(lastBand)) {
      setLevelUp(band);
    } else if (band !== lastBand) {
      setLastBand(band);
      save(KEYS.lastBand, band);
    }
  }, [loaded, band, lastBand]);

  const dismissLevelUp = useCallback(() => {
    if (levelUp) {
      setLastBand(levelUp);
      save(KEYS.lastBand, levelUp);
    }
    setLevelUp(null);
  }, [levelUp]);

  const completeOnboarding = useCallback(async (p: Profile, newPin: string | null) => {
    await save(KEYS.profile, p);
    await save(KEYS.pin, newPin);
    setProfile(p);
    setPin(newPin);
  }, []);

  const completeQuest = useCallback((c: QuestCompletion) => {
    setQuests((prev) => {
      const next = [...prev.filter((q) => q.questId !== c.questId), c];
      save(KEYS.quests, next);
      return next;
    });
  }, []);

  const uncompleteQuest = useCallback((questId: string) => {
    setQuests((prev) => {
      const next = prev.filter((q) => q.questId !== questId);
      save(KEYS.quests, next);
      return next;
    });
  }, []);

  const addJournal = useCallback((e: JournalEntry) => {
    setJournal((prev) => {
      const next = [e, ...prev];
      save(KEYS.journal, next);
      return next;
    });
  }, []);

  const deleteJournal = useCallback((id: string) => {
    setJournal((prev) => {
      const next = prev.filter((e) => e.id !== id);
      save(KEYS.journal, next);
      return next;
    });
  }, []);

  const recordRun = useCallback((r: ScenarioRun) => {
    setRuns((prev) => {
      const next = [...prev, r];
      save(KEYS.runs, next);
      return next;
    });
  }, []);

  const checkPin = useCallback((attempt: string) => pin !== null && attempt === pin, [pin]);

  const setBandOverride = useCallback((override: BandId | null) => {
    setProfile((prev) => {
      if (!prev) return prev;
      const next = { ...prev, bandOverride: override };
      save(KEYS.profile, next);
      return next;
    });
  }, []);

  const resetApp = useCallback(async () => {
    await clearAll();
    setProfile(null);
    setPin(null);
    setQuests([]);
    setJournal([]);
    setRuns([]);
    setLastBand(null);
    setLevelUp(null);
  }, []);

  const value = useMemo<AppValue>(
    () => ({
      loaded, profile, age, naturalBand, band, quests, journal, runs, levelUp,
      dismissLevelUp, completeOnboarding, completeQuest, uncompleteQuest, addJournal,
      deleteJournal, recordRun, checkPin, setBandOverride, resetApp,
    }),
    [loaded, profile, age, naturalBand, band, quests, journal, runs, levelUp, dismissLevelUp,
      completeOnboarding, completeQuest, uncompleteQuest, addJournal, deleteJournal, recordRun,
      checkPin, setBandOverride, resetApp],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppValue {
  const v = useContext(Ctx);
  if (!v) throw new Error('useApp must be used inside AppProvider');
  return v;
}
