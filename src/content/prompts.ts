import { BandId } from '../types';

export const REFLECTION_PROMPTS: Record<BandId, string[]> = {
  explorers: [
    'What made you feel proud today?',
    'Who did you help, or who helped you?',
    'What was hard today, and what did you do about it?',
    'Name one thing you are good at and one thing you want to get better at.',
    "Did anyone try to get you to do something you didn't want to? What happened?",
    'Which friend makes you feel most like yourself? Why?',
    'What is one rule you want to live by?',
    'If you could redo one moment from this week, what would you change?',
  ],
  builders: [
    'What pressure did you feel this week, and how did you handle it?',
    'What do you care about that your friends might not know?',
    'Which choice this week are you proud of?',
    "What's stressing you about exams or the future? What is one step you can take?",
    'Who do you look up to, and what do they do that you want to do too?',
    'When did you disagree with someone this week? How did it go?',
  ],
  leaders: [
    'Where did you lead this week, even in a small way?',
    'What feedback did you get, and what will you do with it?',
    'What kind of adult do you want to be at 25?',
    'What decision are you facing, and what are your options?',
    'What did you say no to this week, and why?',
  ],
};

export const GOAL_PROMPTS: string[] = [
  'Goal: what is one goal for the next 30 days, and how will you know you hit it?',
  "Review: how did last month's goal go? What helped, and what got in the way?",
  'Next step: what will you do this week to move forward?',
];
