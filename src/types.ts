export type BandId = 'explorers' | 'builders' | 'leaders';

export interface Profile {
  firstName: string;
  /** Date of birth as YYYY-MM-DD */
  dob: string;
  schoolCode: string;
  schoolName: string;
  /** A parent can keep a teen in a lower band (never a higher one). Ignored from age 18. */
  bandOverride: BandId | null;
  consentConfirmedAt: string;
  createdAt: string;
}

export interface QuestCompletion {
  questId: string;
  completedAt: string;
  whatIDid: string;
  whatILearned: string;
}

export type JournalKind = 'reflection' | 'goal';

export interface JournalEntry {
  id: string;
  createdAt: string;
  prompt: string | null;
  text: string;
  kind: JournalKind;
}

export interface ScenarioRun {
  scenarioId: string;
  endingId: string;
  completedAt: string;
}

export type Outcome = 'strong' | 'mixed' | 'risky';

export interface ScenarioChoice {
  label: string;
  next: string;
}

export interface ScenarioNode {
  text: string;
  choices?: ScenarioChoice[];
  ending?: { title: string; outcome: Outcome; takeaway: string };
}

export interface Scenario {
  id: string;
  band: BandId;
  title: string;
  summary: string;
  start: string;
  nodes: Record<string, ScenarioNode>;
}

export interface Quest {
  id: string;
  band: BandId;
  title: string;
  description: string;
  skill: string;
}
