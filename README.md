# OpenTimeWindow

A teen leadership app for students aged 13–18: practise tough moments, take on real-world quests and grow into a leader. Android tablet and phone pilot.

Built with React Native and Expo. One APK works on Android tablets and phones:
- **Tablets** (such as the Samsung Galaxy Tab S9+): side navigation rail, two-column layouts, landscape or portrait.
- **Phones** (screens under 600dp wide): bottom tab bar, single-column layouts, tighter spacing.

## What's in this version

| Feature | Explorers (13–14) | Builders (15–16) | Leaders (17–18) |
|---|---|---|---|
| Age band onboarding | ✓ | ✓ | ✓ |
| Pressure simulator | 2 basic scenarios | 2 intermediate scenarios | 2 advanced scenarios |
| Weekly quests | 6 "lead yourself" quests | 6 "lead with others" quests | 6 "lead your community" quests |
| Leadership portfolio | Locked (unlocks at 15) | ✓ | ✓ with export (share sheet) |
| Reflection journal | Guided prompts only | Open, with optional prompts | Open, plus goal reviews |
| Get help (helplines) | ✓ | ✓ | ✓ |

Band rules built in:
- The band is worked out from date of birth and moves up automatically on the 15th and 17th birthdays, with a "level up" screen.
- A parent or guardian (with a 4-digit PIN) can keep a teen in a younger band but cannot move them up early.
- At 18 the content stays at Leaders, parent controls stop applying and the teen manages their own settings.
- Past 18, the app shows a "graduated" screen.

Safety and privacy by design:
- No chat, messaging, followers, feeds or ads. No contact between users at all.
- Everything is stored on the device only. Nothing is sent to any server. Android backup is turned off (`allowBackup: false`) so the journal never goes to the cloud.
- The journal is private to the teen. The parent PIN does not unlock it.
- If a journal entry contains words suggesting distress, harm or abuse, a gentle support screen with helplines appears. It never blocks the teen and never notifies anyone automatically.
- Consent gate: the app will not open without a school pilot code. The school only gives out the code after a parent or guardian signs the consent form.

## Get the APK

Every push to `main` builds an APK with GitHub Actions (`.github/workflows/android-apk.yml`).
Open the latest [Release](../../releases) on your Android tablet or phone, download the `.apk`
and open it to install (allow "Install unknown apps" for your browser when asked).

## Run locally

```bash
npm install
npx expo start          # then open in Expo Go, or press "a" for an Android emulator
```

Checks: `npx tsc --noEmit` and `npx expo lint`.

### Test login
Use the pilot code **OTW-DEMO-2026** and any date of birth that makes the user 13–18.

## Project structure

```
src/app/                   Expo Router routes: _layout (sign-up gate), index (home), simulator,
                           quests, journal, help, settings
src/components/Shell.tsx   App frame: side rail on tablets, bottom tabs on phones, level-up pop-up
src/components/ui.tsx      Design system: Page, PageHeader, Card, Button, Field, Pill and more
src/components/Icon.tsx    All icons (SF Symbols on iOS, Material Symbols on Android via expo-symbols)
src/theme.ts               Colours, type scale, spacing and layout breakpoints
assets/                    App icon, Android adaptive icon layers and in-app logo
src/AppContext.tsx         All app state and on-device storage
src/age.ts                 Age calculation and band rules
src/config.ts              Pilot school codes  ← edit before the pilot
src/content/
  bands.ts                 What each band is called and what it unlocks
  scenarios.ts             Pressure simulator stories (branching)
  quests.ts                Weekly quests per band
  prompts.ts               Journal prompts
  safety.ts                Helplines and support-trigger words  ← verify before the pilot
src/screens/               Screen components used by the routes
src/components/            Shared UI (buttons, cards, nav rail, support panel)
```

Adding content needs no code changes elsewhere: add a scenario object to `scenarios.ts`, a quest to `quests.ts`, or a prompt to `prompts.ts`, with the right `band`.

## Before the pilot with real teens: checklist

1. **Pilot codes.** Replace the demo code in `src/config.ts` with one code per school.
2. **Consent form.** Agree a written parent/guardian consent form with each school; the school hands out the code only after it is signed.
3. **Legal review.** Have a lawyer confirm the consent approach meets India's DPDP Act rules for children (under 18).
4. **Safeguarding review.** Have the school's safeguarding lead or counsellor review every scenario, ending and quest, and the support-trigger words in `safety.ts`.
5. **Helplines.** Confirm each number in `safety.ts` is current, and add the school counsellor's contact if they agree.
6. **One student per tablet.** Data is stored per device. For shared school tablets, reset the app between students (Settings → Reset) or add multi-user support first.
7. **PIN limits.** The parent PIN has no lockout after wrong attempts and can't be recovered (only reset by reinstalling). Fine for a pilot; improve before a wider rollout.

## Not in this version (next steps)

- A backend for school accounts, verified consent records and anonymous pilot analytics (none are collected today).
- Practice room (AI role-play), influence decoder, squads, mentor circles and parent bridge.
- Hindi and regional-language content.
