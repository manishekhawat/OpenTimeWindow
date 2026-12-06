import { Quest } from '../types';

export const QUESTS: Quest[] = [
  // Explorers (13–14): lead yourself
  { id: 'e-routine', band: 'explorers', title: 'Run your own week', description: 'Design a morning routine and keep it for 7 days in a row.', skill: 'Self-discipline' },
  { id: 'e-include', band: 'explorers', title: 'Notice someone left out', description: 'Invite someone who is often alone to join you at lunch or in a game.', skill: 'Empathy' },
  { id: 'e-screen', band: 'explorers', title: 'Screen-time detective', description: 'Track your screen time for 3 days, then cut one app by 30 minutes a day.', skill: 'Self-awareness' },
  { id: 'e-ask', band: 'explorers', title: 'Ask for help', description: "Ask a teacher a question you've been avoiding.", skill: 'Courage' },
  { id: 'e-squad', band: 'explorers', title: 'Squad challenge', description: 'Plan and finish a 30-minute challenge with two classmates, such as tidying a corner of school or building something.', skill: 'Teamwork' },
  { id: 'e-thanks', band: 'explorers', title: 'Thank-you note', description: 'Write a note to someone who helped you this year and give it to them.', skill: 'Gratitude' },

  // Builders (15–16): lead with others
  { id: 'b-study', band: 'builders', title: 'Lead a study group', description: 'Organise and run a one-hour study session for three or more classmates.', skill: 'Leadership' },
  { id: 'b-mistake', band: 'builders', title: 'Interview about a mistake', description: 'Ask an adult about a mistake they learned from, and write down three lessons.', skill: 'Reflection' },
  { id: 'b-conflict', band: 'builders', title: 'Help settle a disagreement', description: 'Help two friends or teammates find a middle ground they both accept.', skill: 'Conflict resolution' },
  { id: 'b-budget', band: 'builders', title: 'Plan a monthly budget', description: 'Track your pocket money for a month and plan what to save.', skill: 'Money sense' },
  { id: 'b-community', band: 'builders', title: 'Small community activity', description: 'Organise a book, clothes or clean-up drive with at least five people.', skill: 'Initiative' },
  { id: 'b-career', band: 'builders', title: 'Career conversation', description: "Talk to someone who works in a field you're curious about, and note what surprised you.", skill: 'Direction' },

  // Leaders (17–18): lead your community
  { id: 'l-team', band: 'leaders', title: 'Lead a team project', description: 'Lead a project with a clear, measurable outcome, for example raising ₹5,000 for a cause or planting 20 trees.', skill: 'Execution' },
  { id: 'l-speak', band: 'leaders', title: 'Speak in public', description: 'Give a 3-minute talk at assembly, a club or a community event.', skill: 'Communication' },
  { id: 'l-mentor', band: 'leaders', title: 'Mentor a younger student', description: 'Help a 13–14 year old with something they find hard, once a week for four weeks.', skill: 'Mentoring' },
  { id: 'l-interview', band: 'leaders', title: 'Mock interview', description: 'Do a mock college or job interview with a teacher or mentor and act on their feedback.', skill: 'Readiness' },
  { id: 'l-civic', band: 'leaders', title: 'Civic check', description: 'Find out how voter registration works where you live and explain it to three people.', skill: 'Citizenship' },
  { id: 'l-capstone', band: 'leaders', title: 'Capstone community project', description: 'Pick a real problem in your community and lead a solution over six weeks or more.', skill: 'Leadership' },
];
