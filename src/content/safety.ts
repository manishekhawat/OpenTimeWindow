/**
 * Safety net.
 *
 * Journal entries never leave the tablet. When an entry contains words that suggest distress,
 * harm or abuse, the app gently shows support options. It never blocks the entry or tells
 * anyone automatically; the teen stays in control.
 *
 * Verify every number below with your safeguarding lead before the pilot starts.
 */
export const HELPLINES = [
  { name: 'Tele-MANAS (mental health support, 24×7, free)', number: '14416' },
  { name: 'Childline (children in need of care or protection)', number: '1098' },
  { name: 'National cyber crime helpline (online threats, scams)', number: '1930' },
  { name: 'Emergency', number: '112' },
];

export const CYBER_REPORT_URL = 'https://cybercrime.gov.in';

const SUPPORT_PHRASES = [
  'kill myself', 'want to die', 'wanna die', 'end my life', 'end it all', 'suicide', 'suicidal',
  'hurt myself', 'harm myself', 'self harm', 'self-harm', 'cut myself', 'no reason to live',
  "can't go on", 'cant go on', 'better off without me', 'hate myself',
  'hits me', 'beats me', 'touched me', 'abuse', 'abused', 'scared to go home',
  'bullied', 'blackmail', 'threatening me', 'threatened me',
];

export function needsSupport(text: string): boolean {
  const t = text.toLowerCase();
  return SUPPORT_PHRASES.some((p) => t.includes(p));
}
