/**
 * Pilot access codes.
 *
 * How consent works in the pilot: the school collects a signed consent form from each
 * parent or guardian, and only then gives the student the school's pilot code.
 * The app will not open without a valid code, so no student can use it before
 * consent has been collected.
 *
 * Replace these with the real codes for each pilot school before installing.
 */
export const PILOT_SCHOOLS: { code: string; name: string }[] = [
  { code: 'COMPASS-DEMO-2026', name: 'Demo School' },
];

export function findSchool(code: string): { code: string; name: string } | null {
  const clean = code.trim().toUpperCase();
  return PILOT_SCHOOLS.find((s) => s.code === clean) ?? null;
}
