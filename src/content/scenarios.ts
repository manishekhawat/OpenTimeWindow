import { Scenario } from '../types';

export const SCENARIOS: Scenario[] = [
  // ───────────── Explorers (13–14) ─────────────
  {
    id: 'group-chat',
    band: 'explorers',
    title: 'The group chat turns',
    summary: 'A classmate is being mocked in your class group chat.',
    start: 's',
    nodes: {
      s: {
        text: 'Your class WhatsApp group is buzzing. Someone posts an edited photo of Meera from your class with a mean caption. Within a minute, six people react with 😂. Meera is in the group too.',
        choices: [
          { label: 'Add a 😂 too, since everyone else did', next: 'laugh' },
          { label: 'Say nothing and keep scrolling', next: 'silent' },
          { label: 'Reply: "Not cool. Delete it."', next: 'speak' },
        ],
      },
      laugh: {
        text: "The next morning Meera isn't in school. Her best friend says she cried all evening. Your 😂 is still there, with your name on it.",
        choices: [
          { label: 'Remove your reaction and message Meera to say sorry', next: 'e_apologise' },
          { label: 'Tell yourself it was just a joke', next: 'e_shrug' },
        ],
      },
      silent: {
        text: 'The chat keeps going. More people pile on, and someone turns the photo into a sticker. Nobody has said anything to stop it.',
        choices: [
          { label: 'Take screenshots and show a teacher or parent you trust', next: 'e_report' },
          { label: 'Quietly leave the group', next: 'e_leave' },
        ],
      },
      speak: {
        text: 'Someone replies "relax, it\'s a joke 🙄". Then two classmates write "yeah, delete it" and the photo is removed. Your heart is still racing.',
        choices: [
          { label: 'Message Meera privately: "That wasn\'t okay. You alright?"', next: 'e_checkin' },
          { label: 'Fire back at the person who told you to relax', next: 'e_argue' },
        ],
      },
      e_apologise: { text: '', ending: { title: 'Owning it', outcome: 'mixed', takeaway: 'Undoing a mistake takes courage. Meera may need time, but removing your reaction and saying sorry shows her not everyone was laughing. Next time, the pause before you react is where your power is.' } },
      e_shrug: { text: '', ending: { title: "The joke that wasn't", outcome: 'risky', takeaway: "Something can be a joke to the group and still hurt one person badly. When you feel uneasy, that feeling is information. It's not too late to remove the reaction and check on Meera." } },
      e_report: { text: '', ending: { title: 'Getting help', outcome: 'strong', takeaway: "Bringing in an adult isn't snitching when someone is being hurt. Screenshots give them what they need to act. You protected Meera without having to fight the whole chat alone." } },
      e_leave: { text: '', ending: { title: 'Stepping away', outcome: 'mixed', takeaway: 'Leaving protects you, but Meera is still in there. Leaving and telling a trusted adult, or sending Meera a kind message, turns stepping away into standing up.' } },
      e_checkin: { text: '', ending: { title: "A leader's move", outcome: 'strong', takeaway: 'You stopped the pile-on and then checked on the person who was hurt. That is leadership: one clear voice often gives others permission to speak up too.' } },
      e_argue: { text: '', ending: { title: 'Won the point, lost the plot', outcome: 'mixed', takeaway: 'You did the brave part. Turning it into an argument shifts the focus to you instead of Meera. A calm line and a private check-in usually do more.' } },
    },
  },
  {
    id: 'game-friend',
    band: 'explorers',
    title: 'The online "friend"',
    summary: 'Someone you met in a game wants to move the chat somewhere private.',
    start: 's',
    nodes: {
      s: {
        text: 'For three weeks you\'ve been playing an online game with "SkyHunter". They\'re funny, help you level up and even gifted you coins. Tonight they message: "Let\'s chat on a private app instead. Don\'t tell your parents, they wouldn\'t get our friendship."',
        choices: [
          { label: 'Agree and move to the private app', next: 'moved' },
          { label: 'Say: "I\'d rather keep chatting in the game."', next: 'stay' },
          { label: 'Show the message to a parent or older sibling', next: 'e_tell' },
        ],
      },
      moved: {
        text: 'On the new app, SkyHunter asks which school you go to, and for a photo of you "so I know what my friend looks like".',
        choices: [
          { label: 'Refuse, block them and tell a trusted adult', next: 'e_recover' },
          { label: "Send the photo, since they've been so nice", next: 'e_shared' },
        ],
      },
      stay: {
        text: 'SkyHunter gets upset: "Wow. I thought we were friends. After all the coins I gave you?"',
        choices: [
          { label: 'Block and report them, then tell an adult', next: 'e_block' },
          { label: 'Feel guilty and apologise to them', next: 'e_guilt' },
        ],
      },
      e_tell: { text: '', ending: { title: 'Trusting your gut', outcome: 'strong', takeaway: '"Keep it secret from your parents" is a big red flag. Real friends don\'t ask you to hide them. Telling an adult early is the safest and smartest move.' } },
      e_recover: { text: '', ending: { title: 'Pulling out in time', outcome: 'mixed', takeaway: 'Personal details and photos are exactly what someone with bad intentions wants. You stopped before sharing, blocked them and got help. That is a strong recovery.' } },
      e_shared: { text: '', ending: { title: "It's not your fault", outcome: 'risky', takeaway: "People who want to harm young people often spend weeks being kind and giving gifts first. If you've shared something, you are not in trouble: stop replying, tell a trusted adult now and report it. In India you can call 1930 or use cybercrime.gov.in." } },
      e_block: { text: '', ending: { title: 'Not fooled by guilt', outcome: 'strong', takeaway: "Gifts can be used to make you feel you owe someone. You don't. Blocking, reporting and telling an adult protects you and other players too." } },
      e_guilt: { text: '', ending: { title: 'Guilt is a tool', outcome: 'risky', takeaway: "Making you feel guilty is a way to pull you back in. You don't owe anyone your safety. Block them, report the account and tell an adult you trust." } },
    },
  },

  // ───────────── Builders (15–16) ─────────────
  {
    id: 'bus-stop-vape',
    band: 'builders',
    title: 'The vape at the bus stop',
    summary: 'Friends are passing around a vape and offer it to you.',
    start: 's',
    nodes: {
      s: {
        text: 'After tuition, your friends are at the bus stop passing around a vape. Aryan holds it out to you: "Come on, one hit. It\'s literally just flavour."',
        choices: [
          { label: 'Take one puff so they stop asking', next: 'puff' },
          { label: 'Laugh it off: "Nah, I\'m good. I need my lungs for football."', next: 'joke' },
          { label: 'Walk to the other end of the stop without saying anything', next: 'walk' },
        ],
      },
      puff: {
        text: 'Next day Aryan asks if you want to chip in ₹500 to buy one together. "You liked it, right?"',
        choices: [
          { label: 'Say: "Honestly, I didn\'t. I\'m out."', next: 'e_reset' },
          { label: "Pay so you don't look fake", next: 'e_hooked' },
        ],
      },
      joke: {
        text: 'Aryan teases: "Scared?" A couple of others laugh. Kabir, who also didn\'t take it, looks at you.',
        choices: [
          { label: 'Stay friendly, keep your no and change the topic to the match', next: 'e_steady' },
          { label: 'Give in to stop the teasing', next: 'e_cave' },
        ],
      },
      walk: {
        text: 'The next day the group asks why you ghosted them at the bus stop.',
        choices: [
          { label: 'Be honest: "Vaping\'s not my thing. Doesn\'t mean I don\'t want to hang out."', next: 'e_honest' },
          { label: 'Start avoiding them altogether', next: 'e_isolate' },
        ],
      },
      e_reset: { text: '', ending: { title: 'Changing your mind is allowed', outcome: 'mixed', takeaway: 'One puff doesn\'t define you. Saying "I\'m out" clearly is how you stop a habit before it starts. Most vapes contain nicotine, which hooks a teenage brain fast.' } },
      e_hooked: { text: '', ending: { title: 'Paying to fit in', outcome: 'risky', takeaway: "Spending money to keep up an image is how a habit locks in. It's okay to step back now. If it's hard to stop, talking to a parent, counsellor or doctor helps." } },
      e_steady: { text: '', ending: { title: 'Calm no', outcome: 'strong', takeaway: "A light, confident no plus a change of topic is hard to argue with. You also gave Kabir backup, and that's quiet leadership." } },
      e_cave: { text: '', ending: { title: 'The teasing wins this round', outcome: 'risky', takeaway: 'Teasing works because it feels uncomfortable for a minute. Practise one line you can repeat without explaining. It gets easier each time.' } },
      e_honest: { text: '', ending: { title: 'Clear and kind', outcome: 'strong', takeaway: 'You kept the friendship and your boundary. People respect a straight answer more than you would think.' } },
      e_isolate: { text: '', ending: { title: 'Too far the other way', outcome: 'mixed', takeaway: "Distance can be healthy, but you don't have to lose friends to keep your values. Try being honest first; you'll find out who respects you." } },
    },
  },
  {
    id: 'betting-tip',
    band: 'builders',
    title: 'The betting app tip',
    summary: 'A friend says you can double your money on a betting app.',
    start: 's',
    nodes: {
      s: {
        text: 'Your friend Ishaan shows you his phone: he says he won ₹4,000 on a fantasy betting app this week. "Use my referral link. Just take ₹2,000 from your mom\'s UPI. You\'ll double it by Sunday."',
        choices: [
          { label: 'Do it, since he clearly knows what he\'s doing', next: 'bet' },
          { label: 'Ask: "How much have you lost overall?"', next: 'ask' },
          { label: 'Say no and tell him it sounds like a trap', next: 'e_no' },
        ],
      },
      bet: {
        text: 'You lose the ₹2,000 by Saturday. Ishaan says: "Bad luck. Put in another ₹2,000 and win it back before your mom notices."',
        choices: [
          { label: 'Stop and tell your mom what happened', next: 'e_own' },
          { label: 'Bet again to win it back', next: 'e_chase' },
        ],
      },
      ask: {
        text: 'Ishaan goes quiet, then admits he is down ₹9,000 overall and owes his cousin money.',
        choices: [
          { label: 'Suggest he talks to an adult, and offer to go with him', next: 'e_support' },
          { label: "Decide you'll probably be luckier than him", next: 'bet' },
        ],
      },
      e_no: { text: '', ending: { title: 'Spotting the hook', outcome: 'strong', takeaway: 'These apps show you the wins and hide the losses. Saying no, and naming it out loud, might help Ishaan too.' } },
      e_own: { text: '', ending: { title: 'Owning a mistake early', outcome: 'mixed', takeaway: "It's hard, but telling your mom now stops a small loss becoming a big secret. Using a parent's UPI without asking is a trust issue, and fixing it quickly matters." } },
      e_chase: { text: '', ending: { title: 'Chasing losses', outcome: 'risky', takeaway: '"Win it back" is how gambling hooks people of every age. The best move is to stop and tell an adult. If it feels out of control, asking for help is a strong thing to do.' } },
      e_support: { text: '', ending: { title: "Having a friend's back", outcome: 'strong', takeaway: 'Asking the real question showed you the truth. Offering to go with him to an adult is what a good friend and leader does.' } },
    },
  },

  // ───────────── Leaders (17–18) ─────────────
  {
    id: 'party-ride',
    band: 'leaders',
    title: 'The ride home',
    summary: 'A friend who has been drinking offers you a lift on his scooter.',
    start: 's',
    nodes: {
      s: {
        text: "It's 11 pm at a friend's party. Some people have been drinking. Rohan, who's had a few beers, grabs his scooter keys: \"I'm fine. Hop on, I'll drop you home.\"",
        choices: [
          { label: "Get on. It's only 10 minutes", next: 'ride' },
          { label: 'Say no for yourself, but let him go', next: 'solo' },
          { label: 'Ask for his keys and offer to call a cab or a parent', next: 'keys' },
        ],
      },
      ride: {
        text: 'Halfway home, Rohan swerves to miss a pothole and nearly hits an auto. He laughs it off, but your hands are shaking.',
        choices: [
          { label: 'Tell him to pull over and call a parent to pick you both up', next: 'e_stop' },
          { label: 'Hold on and hope you make it', next: 'e_luck' },
        ],
      },
      solo: {
        text: 'You book your own cab. On the way, you keep thinking about Rohan on the road.',
        choices: [
          { label: 'Call a friend still at the party to stop him', next: 'e_call' },
          { label: "Assume he'll be fine", next: 'e_assume' },
        ],
      },
      keys: {
        text: 'Rohan gets annoyed: "Bro, chill. You\'re embarrassing me." A few people are watching.',
        choices: [
          { label: 'Keep it low-key: "Just tonight. I\'ll split the cab with you."', next: 'e_keys' },
          { label: "Back down, it's his decision", next: 'solo' },
        ],
      },
      e_stop: { text: '', ending: { title: 'Getting off the road', outcome: 'mixed', takeaway: "Stopping took guts after you'd already got on. Even one drink slows reaction time, and a few make a crash far more likely. A call home at midnight beats a hospital visit." } },
      e_luck: { text: '', ending: { title: "Luck isn't a plan", outcome: 'risky', takeaway: 'You made it this time. Next time, decide before the party how you are getting home, so the choice is already made.' } },
      e_call: { text: '', ending: { title: 'Looking out for him', outcome: 'strong', takeaway: "You kept yourself safe and still tried to protect Rohan. A friend at the party could do what you couldn't from the cab." } },
      e_assume: { text: '', ending: { title: 'Hoping for the best', outcome: 'risky', takeaway: "It's easy to think it's not your problem. A quick call might have stopped him. Leaders step in even when it's awkward." } },
      e_keys: { text: '', ending: { title: 'Calm leadership under pressure', outcome: 'strong', takeaway: 'You kept it quiet, gave him a way to save face and offered a real alternative. That is what leading in an awkward moment looks like.' } },
    },
  },
  {
    id: 'dm-threat',
    band: 'leaders',
    title: 'The threat in your DMs',
    summary: 'Someone you met online threatens you and demands money.',
    start: 's',
    nodes: {
      s: {
        text: "You've been chatting with someone on Instagram for a week. They seemed your age and friendly. Tonight they message: they say they have an edited, embarrassing photo of you and will send it to all your followers unless you pay ₹10,000 within an hour.",
        choices: [
          { label: 'Pay quickly so it goes away', next: 'pay' },
          { label: 'Plead with them and keep talking', next: 'plead' },
          { label: 'Stop replying, screenshot everything and tell a trusted adult', next: 'e_report' },
        ],
      },
      pay: {
        text: 'Twenty minutes after you pay, a new message arrives: "Now ₹20,000, or I send it."',
        choices: [
          { label: 'Stop paying, save the evidence and tell an adult', next: 'e_late' },
          { label: 'Find more money somehow', next: 'e_spiral' },
        ],
      },
      plead: {
        text: 'They get more aggressive and send a countdown timer. Your stomach drops.',
        choices: [
          { label: 'Block them, save screenshots and call a trusted adult right now', next: 'e_report' },
          { label: 'Pay to make it stop', next: 'pay' },
        ],
      },
      e_report: { text: '', ending: { title: 'You did exactly the right thing', outcome: 'strong', takeaway: 'This is a common scam called sextortion. Not paying, saving evidence and getting an adult involved is the best response. Report it at cybercrime.gov.in or call 1930. It is never your fault.' } },
      e_late: { text: '', ending: { title: 'Stopping the cycle', outcome: 'mixed', takeaway: 'Paying almost never ends it; they usually ask for more. Stopping now, keeping evidence and getting help is the right move. You are not in trouble. The person threatening you is the one committing a crime.' } },
      e_spiral: { text: '', ending: { title: 'There is a way out', outcome: 'risky', takeaway: "Scammers rely on panic and shame. You don't have to handle this alone. Tell a trusted adult, report it at cybercrime.gov.in or call 1930. If you feel overwhelmed, call Tele-MANAS on 14416." } },
    },
  },
];
