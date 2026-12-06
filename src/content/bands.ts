import { BandId } from '../types';

export type JournalMode = 'guided' | 'open' | 'goals';
export type PortfolioMode = 'locked' | 'on' | 'export';

export interface BandInfo {
  id: BandId;
  name: string;
  ages: string;
  focus: string;
  themes: string;
  simulatorLevel: string;
  questTrack: string;
  journalMode: JournalMode;
  portfolio: PortfolioMode;
  unlocked: string[];
}

export const BANDS: Record<BandId, BandInfo> = {
  explorers: {
    id: 'explorers',
    name: 'Explorers',
    ages: '13–14',
    focus: 'Know yourself, choose your circle',
    themes: 'Identity, friendships, online safety basics, screen habits',
    simulatorLevel: 'Basic',
    questTrack: 'Lead yourself',
    journalMode: 'guided',
    portfolio: 'locked',
    unlocked: ['Guided reflection journal', 'Pressure simulator (basic)', 'Weekly quests: lead yourself'],
  },
  builders: {
    id: 'builders',
    name: 'Builders',
    ages: '15–16',
    focus: 'Handle pressure, find your direction',
    themes: 'Board-exam stress, stream and career choice, healthy relationships',
    simulatorLevel: 'Intermediate',
    questTrack: 'Lead with others',
    journalMode: 'open',
    portfolio: 'on',
    unlocked: ['Open journaling', 'Pressure simulator (intermediate)', 'Weekly quests: lead with others', 'Leadership portfolio'],
  },
  leaders: {
    id: 'leaders',
    name: 'Leaders',
    ages: '17–18',
    focus: 'Lead others, step into adulthood',
    themes: 'Entrance exams, college and career readiness, managing money, voting, independence',
    simulatorLevel: 'Advanced',
    questTrack: 'Lead your community',
    journalMode: 'goals',
    portfolio: 'export',
    unlocked: ['Journaling with goal reviews', 'Pressure simulator (advanced)', 'Weekly quests: lead your community', 'Portfolio export for applications'],
  },
};
