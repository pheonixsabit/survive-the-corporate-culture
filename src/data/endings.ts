import type { Ending, EndingId } from '../types/game';

export const ENDINGS: Record<EndingId, Ending> = {
  ending_1: {
    id: 'ending_1',
    number: 1,
    title: 'Dhaka Traffic & Biometric Punch',
    type: 'FIRED',
    subtitle: '9:04 AM at Bijoy Sarani, 9:05 AM Show-Cause',
    description:
      'You left Mirpur at 7:15 AM, survived a 90-minute gridlock at Farmgate, and sprinted up 6 flights of stairs—only for the biometric machine to reject your sweaty thumb at 9:03 AM. Kamrul Sir called it "lack of ownership" and HR processed your termination before lunch.',
    survivalTip:
      'Leave 3 hours early, bribe Rafiq Mama for a heads-up, or carry dry tissue for the fingerprint scanner.',
    badgeIcon: '🚦',
    facedCharacter: 'Kamrul Sir',
  },
  ending_2: {
    id: 'ending_2',
    number: 2,
    title: '11:30 PM WhatsApp "Urgent Deck" Burnout',
    type: 'RESIGNED',
    subtitle: '"Just 2 slides, bhai, client call at 8 AM"',
    description:
      'After the 14th "Pls do the needful asap" WhatsApp ping at 11:42 PM while you were eating cold bhuna khichuri, your last neuron snapped. You sent a 1-line resignation email with "Peace out" in the subject line and blocked the office group.',
    survivalTip:
      'Never open WhatsApp after 9 PM without turning off read receipts first.',
    badgeIcon: '📱',
    facedCharacter: 'Kamrul Sir',
  },
  ending_3: {
    id: 'ending_3',
    number: 3,
    title: 'The "Bhaiya / Sir" Ego Clash',
    type: 'FIRED',
    subtitle: 'You called a VP "Bhaiya" in front of the MD',
    description:
      'In Bangladesh corporate culture, pronouns are a minefield. You accidentally addressed Kamrul Sir as "Kamrul Bhaiya" during a boardroom townhall. The room went dead silent, the AC felt 10 degrees colder, and by 4 PM Nusrat Apa handed you a severance letter.',
    survivalTip:
      'When in doubt, everyone two grades above you is "Sir" or "Apa"—never "Bhaiya".',
    badgeIcon: '🫡',
    facedCharacter: 'Kamrul Sir',
  },
  ending_4: {
    id: 'ending_4',
    number: 4,
    title: 'Tong-er Dokan & Office Politics Scapegoat',
    type: 'FIRED',
    subtitle: 'What happens at the tea stall never stays at the tea stall',
    description:
      'You vented about management over a ৳10 cup of doodh cha and Benson at the downstairs tong. Unfortunately, Sajid Bhaiya’s cousin’s friend was standing right behind you. By next morning, you were officially the scapegoat for Q3’s missed KPI.',
    survivalTip:
      'At the tong-er dokan, only praise the company or talk about cricket.',
    badgeIcon: '☕',
    facedCharacter: 'Sajid Bhaiya',
  },
  ending_5: {
    id: 'ending_5',
    number: 5,
    title: 'The 3% Increment & Eid Bonus Illusion',
    type: 'RESIGNED',
    subtitle: 'Inflation: 10%. Appraisal: "Market is tough, bhai."',
    description:
      'After pulling 60-hour weeks all year, HR handed you an appraisal letter with a ৳950 increment and announced the Eid bonus would be "adjusted against performance." Your wallet hit zero after paying Dhaka house rent, and you walked out to freelance.',
    survivalTip:
      'Always keep a side-hustle or emergency bKash stash before appraisal season.',
    badgeIcon: '💸',
    facedCharacter: 'Nusrat Apa',
  },
  ending_6: {
    id: 'ending_6',
    number: 6,
    title: 'Chotu Syndrome / Personal Errands Refusal',
    type: 'FIRED',
    subtitle: '"Amar bashar Wi-Fi bill ta diye asho toh"',
    description:
      'You politely reminded Kamrul Sir that fetching his daughter’s school admission form and paying his DESCO bill wasn’t in your JD. He stared at you for five seconds and said, "Attitude problem." HR agreed immediately.',
    survivalTip:
      'Either delegate personal errands smoothly to Rafiq Mama or smile and expense the Rickshaw fare.',
    badgeIcon: '🧾',
    facedCharacter: 'Kamrul Sir',
  },
  ending_7: {
    id: 'ending_7',
    number: 7,
    title: 'No-Leave Culture & Dengue Medical Proof',
    type: 'RESIGNED',
    subtitle: '"Platelet 45,000? Can you still join the Zoom?"',
    description:
      'Lying on a hospital bed with 103°F fever and a dengue NS1 positive report, Nusrat Apa asked for a live selfie with your IV drip to approve 2 days of sick leave. You ripped off the hospital band, drafted your resignation, and chose survival.',
    survivalTip:
      'Keep your sanity above zero and never apologize for actually being sick.',
    badgeIcon: '🏥',
    facedCharacter: 'Nusrat Apa',
  },
  ending_8: {
    id: 'ending_8',
    number: 8,
    title: 'The Credit-Stealer Presentation PIP',
    type: 'FIRED',
    subtitle: 'Your slides, Sajid Bhaiya’s voice, your PIP',
    description:
      'You stayed up until 3 AM building the 40-slide strategy deck. Sajid Bhaiya removed your name from the cover, presented it to the MD, and got a standing ovation—then told Kamrul Sir your "raw data had formatting errors." Welcome to a 30-day PIP.',
    survivalTip:
      'CC the boss on every draft and watermark your deck until 5 minutes before the meeting.',
    badgeIcon: '📊',
    facedCharacter: 'Sajid Bhaiya',
  },
  ending_9: {
    id: 'ending_9',
    number: 9,
    title: 'Monsoon / Hartal Mandatory Office Absconding',
    type: 'FIRED',
    subtitle: 'Waist-deep water in Dhanmondi is not a valid excuse',
    description:
      'With knee-deep monsoon flooding in Mirpur and zero CNGs on the road during a sudden blockade, you asked to work from home. Management declared "WFH is suspended" and marked you Absconding after two days.',
    survivalTip:
      'Take a boat, expense a Pathao bike, or crash at a colleague’s place near Gulshan.',
    badgeIcon: '🌧️',
    facedCharacter: 'Dhaka Commute',
  },
  ending_10: {
    id: 'ending_10',
    number: 10,
    title: 'Notice Period & NOC Hostage',
    type: 'RESIGNED',
    subtitle: '90-day notice period vs. new offer letter',
    description:
      'You finally landed a better offer at a Gulshan MNC, but Nusrat Apa invoked the 90-day notice clause and refused to issue your Release Letter & NOC unless you trained three interns and forfeited your final month’s salary. You walked away anyway—free at last.',
    survivalTip:
      'Never announce your new company name until your NOC and experience letter are in your hand.',
    badgeIcon: '🔒',
    facedCharacter: 'Nusrat Apa',
  },
  ending_11: {
    id: 'ending_11',
    number: 11,
    title: 'Culture Mismatch — Forced Out',
    type: 'FIRED',
    subtitle: 'Openly clashed with HR & Leadership over "culture alignment"',
    description:
      'Skipping a single picnic only gets you a sarcastic HR remark—but when you directly confronted Nusrat Apa and Kamrul Sir over forced "team-spirit" theatrics, leadership branded you a "culture mismatch" and forced you out.',
    survivalTip:
      'Nod politely at corporate culture speeches—save your battles for actual salary and leave.',
    badgeIcon: '🎭',
    facedCharacter: 'Nusrat Apa & Kamrul Sir',
  },
  ending_12: {
    id: 'ending_12',
    number: 12,
    title: 'The "Wrong WhatsApp Group" Disaster',
    type: 'FIRED',
    subtitle: 'Meant for "Tong Boys", sent to "Official Management Group"',
    description:
      'You typed a fiery Banglish rant with a crying-laughing sticker mocking Kamrul Sir’s tie and Sajid Bhaiya’s PowerPoint skills—and hit Send in the Official Company Group instead of your friends’ chat. "Delete for Everyone" failed because your GP data buffered. Terminated in 7 minutes.',
    survivalTip:
      'Use two different WhatsApp themes or never type boss names in any chat app.',
    badgeIcon: '💬',
    facedCharacter: 'Kamrul Sir',
  },
  ending_13: {
    id: 'ending_13',
    number: 13,
    title: 'The "16°C AC & Dress Code Police" Clash',
    type: 'FIRED',
    subtitle: 'Hoodie in Gulshan = "Lack of Corporate Decorum"',
    description:
      'The office AC was blasting at 16°C like a cold storage unit, so you wore a clean dark hoodie over your shirt. Nusrat Apa cited the 2014 Dress Code Manual, Kamrul Sir said you looked "unprofessional," and you were shown the door before tea break.',
    survivalTip:
      'Keep a formal blazer on the back of your chair strictly for AC survival.',
    badgeIcon: '❄️',
    facedCharacter: 'Nusrat Apa',
  },
  ending_14: {
    id: 'ending_14',
    number: 14,
    title: 'The "CCTV Break-Time Audit"',
    type: 'RESIGNED',
    subtitle: '14 minutes at the tong = 40-minute HR interrogation',
    description:
      'HR pulled CCTV footage from the lobby elevator and sent you a timestamped spreadsheet: "Tea break: 11:12 AM to 11:26 AM (4 mins over)." Realizing you were being timed like a factory floor machine, you dropped your ID card on Nusrat Apa’s desk and walked out.',
    survivalTip:
      'Carry a notepad whenever you walk past a CCTV camera so it looks like an "urgent client call."',
    badgeIcon: '📹',
    facedCharacter: 'Nusrat Apa',
  },
  ending_15: {
    id: 'ending_15',
    number: 15,
    title: 'The "MD\'s Bhaipo (Nepotism)" Replacement',
    type: 'FIRED',
    subtitle: 'You trained your own replacement from North South',
    description:
      'Kamrul Sir asked you to "mentor" the MD’s nephew fresh out of university for two weeks. On day 15, HR called it "role redundancy restructuring," handed your exact desk and KPIs to the bhaipo, and wished you luck.',
    survivalTip:
      'Never document 100% of your secret Excel macros for a "visiting trainee."',
    badgeIcon: '👔',
    facedCharacter: 'MD Saheb',
  },
  ending_16: {
    id: 'ending_16',
    number: 16,
    title: 'The "Load-Shedding & Hotspot Blame"',
    type: 'FIRED',
    subtitle: 'DESCO outage in Mohammadpur is your personal failure',
    description:
      'During a 3-hour evening load-shedding and broadband fiber cut, your mobile hotspot dropped mid-demo with a foreign client. Kamrul Sir yelled, "Why don’t you have a dual-ISP IPS backup like a serious professional?" and terminated you for "reliability issues."',
    survivalTip:
      'Keep a 20,000mAh power bank and two SIM cards loaded with emergency data packs.',
    badgeIcon: '🔌',
    facedCharacter: 'Kamrul Sir',
  },
  ending_17: {
    id: 'ending_17',
    number: 17,
    title: 'The "WFH Webcam Surveillance" Burnout',
    type: 'RESIGNED',
    subtitle: '8 hours of mandatory live Zoom camera while "working from home"',
    description:
      'Management finally allowed WFH—on the condition that you stay on a silent, unmuted-mic Zoom call with your webcam pointed at your face from 9 AM to 6 PM. After getting scolded for taking a 3-minute bathroom break, you closed the laptop forever.',
    survivalTip:
      'If WFH requires live CCTV, just go to the office and enjoy the free AC.',
    badgeIcon: '💻',
    facedCharacter: 'Sajid Bhaiya',
  },
  ending_18: {
    id: 'ending_18',
    number: 18,
    title: 'The "Mandatory Office Chanda" Drain',
    type: 'RESIGNED',
    subtitle: 'MD birthday, Boss anniversary, HR farewell, Iftar party...',
    description:
      'Every week brought a new "voluntary" ৳1,500 bKash chanda tracker from Nusrat Apa. Between Boss’s wedding anniversary, Sajid Bhaiya’s baby shower, and 3 farewell cakes, half your salary vanished into office gifts. You resigned to protect your bKash balance.',
    survivalTip:
      'Always keep your main savings in a separate bank account and claim "bKash limit sesh."',
    badgeIcon: '🎂',
    facedCharacter: 'Nusrat Apa',
  },
  ending_19: {
    id: 'ending_19',
    number: 19,
    title: 'The "Promised Yesterday" Client Launch Crash',
    type: 'FIRED',
    subtitle: 'Sales sold a 3-month feature with a 2-day deadline',
    description:
      'Sajid Bhaiya promised a client a full portal launch by Friday without telling you until Wednesday 5 PM. When the untested demo crashed live in front of the MD, Sajid pointed at you and said, "Technical team-er execution issue." You took the fall.',
    survivalTip:
      'Put every impossible deadline risk in writing via email before touching a single line of work.',
    badgeIcon: '💥',
    facedCharacter: 'Sajid Bhaiya',
  },
  ending_20: {
    id: 'ending_20',
    number: 20,
    title: 'The "Infinite Probation Extension" Loop',
    type: 'RESIGNED',
    subtitle: 'Month 15 of a 3-month probation period',
    description:
      'Your offer letter promised confirmation and a salary review after 3 months. Yet every quarter, Nusrat Apa smiled and said, "Management wants to observe your leadership maturity for 3 more months." On probation extension #5, you finally walked out.',
    survivalTip:
      'If confirmation doesn’t happen by month 6, start interviewing immediately.',
    badgeIcon: '⏳',
    facedCharacter: 'Nusrat Apa',
  },
  ending_21: {
    id: 'ending_21',
    number: 21,
    title: 'The "Eid Ticket & Leave Rejection" Trap',
    type: 'RESIGNED',
    subtitle: 'Bought Shohoz bus ticket 3 weeks ago; HR cancelled leave on Chand Raat',
    description:
      'You queued online at 6 AM to grab a Hanif Enterprise AC ticket to Bogura for Eid. On the night before your journey, Nusrat Apa messaged: "Urgent client audit—all Eid leave cancelled." You chose Amma’s biryani over Kamrul Sir’s spreadsheet and resigned on the spot.',
    survivalTip:
      'Get your Eid leave signed on paper with HR stamp before booking non-refundable bus or train tickets.',
    badgeIcon: '🎫',
    facedCharacter: 'Nusrat Apa',
  },
  ending_22: {
    id: 'ending_22',
    number: 22,
    title: 'The "Surprise Client Floor Inspection"',
    type: 'FIRED',
    subtitle: 'A single empty plastic tea cup on your desk ruined "brand image"',
    description:
      'A European buyer walked onto the 5th floor unannounced. Unfortunately, Rafiq Mama’s half-empty doodh cha cup and a crumpled singara paper were sitting next to your keyboard. Kamrul Sir blamed you for "sloppy housekeeping" and terminated your contract.',
    survivalTip:
      'Keep a decoy clean folder on your desk to hide snacks and cha cups within 0.5 seconds.',
    badgeIcon: '🧹',
    facedCharacter: 'Client / Auditor',
  },
  ending_23: {
    id: 'ending_23',
    number: 23,
    title: 'The "Shared Excel #REF! Scapegoat"',
    type: 'FIRED',
    subtitle: 'Sajid Bhaiya deleted a tab; your name was on "Last Modified"',
    description:
      'Someone wiped out the Q4 revenue formula in the shared Master Sheet, turning 400 cells into `#REF!`. Because you opened the file 2 minutes later to check a number, Excel showed your name under Last Modified. Kamrul Sir didn’t want to hear about Version History.',
    survivalTip:
      'Never open a shared company Excel sheet without saving a timestamped local backup first.',
    badgeIcon: '📉',
    facedCharacter: 'Sajid Bhaiya',
  },
  ending_24: {
    id: 'ending_24',
    number: 24,
    title: 'The "VIP Protocol 4-Hour Dhaka Gridlock"',
    type: 'RESIGNED',
    subtitle: 'Stuck in Banani traffic with 0% battery & Kamrul Sir yelling on call',
    description:
      'VIP movement shut down Airport Road for 4 hours straight. Sitting inside a breathless local bus at Kakoli with 2% phone battery while Kamrul Sir screamed "Why aren’t you at the Gulshan venue yet?", you calmly sent your resignation text and got off the bus to walk home.',
    survivalTip:
      'Always check Dhaka traffic alert groups before agreeing to any cross-city client errand.',
    badgeIcon: '🚌',
    facedCharacter: 'Dhaka Commute',
  },
  ending_25: {
    id: 'ending_25',
    number: 25,
    title: 'The "LinkedIn \'Open To Work\' Snitch"',
    type: 'FIRED',
    subtitle: 'HR’s burner account spotted your green banner in 12 minutes',
    description:
      'You quietly turned on LinkedIn’s "Open to Work (Recruiters Only)"—or so you thought. Nusrat Apa’s cousin works at a recruitment agency, took a screenshot, and forwarded it to Kamrul Sir. You were summoned to HR for "lack of loyalty" before lunch.',
    survivalTip:
      'Never use the public green #OpenToWork frame while still employed in Dhaka corporate.',
    badgeIcon: '🔍',
    facedCharacter: 'Nusrat Apa',
  },
  ending_26: {
    id: 'ending_26',
    number: 26,
    title: 'Interview Not Passed',
    type: 'FIRED',
    subtitle: 'Rejected before even getting a biometric thumb scan',
    description:
      'You asked for fair pay, strict 9-to-5 hours, or work-life balance during the Level 0 Dhaka job interview. Nusrat Apa closed your CV folder with a polite smile, Kamrul Sir stopped taking notes, and the security guard escorted you back to the elevator.',
    survivalTip:
      'In a Dhaka corporate interview, nod enthusiastically at "we are a family" and "flexible hours" until you get the offer letter.',
    badgeIcon: '🚫',
    facedCharacter: 'Interview Panel',
  },
  ending_27: {
    id: 'ending_27',
    number: 27,
    title: 'Three Strikes & Out',
    type: 'FIRED',
    subtitle: 'Failed promotion 3 times straight — terminated on the 4th appraisal',
    description:
      'After three consecutive rejected appraisals, HR finally ran out of patience. On your fourth promotion attempt, Kamrul Sir stamped your file "Zero Growth Potential" and Nusrat Apa handed you a one-way exit clearance.',
    survivalTip:
      'Raise your Sanity, Politics, and Boss Favor—or unlock more Office Diary entries—before hitting Attempt Promotion.',
    badgeIcon: '❌',
    facedCharacter: 'Kamrul Sir',
  },
  ending_28: {
    id: 'ending_28',
    number: 28,
    title: 'Fired from Intern Position',
    type: 'FIRED',
    subtitle: 'Didn’t even survive the ৳8,000 Intern desk',
    description:
      'You failed your very first promotion attempt from Intern to Contractual. Kamrul Sir declared you "not hungry enough for corporate hustle," and management decided not to renew your internship.',
    survivalTip:
      'Boost your Promotion Chance above 60% with desk tasks and senior conversations before attempting your first promotion.',
    badgeIcon: '📋',
    facedCharacter: 'Kamrul Sir',
  },
  ending_29: {
    id: 'ending_29',
    number: 29,
    title: 'Neglect of Duty (Task Bomb)',
    type: 'FIRED',
    subtitle: 'You ignored a senior’s urgent !! task until it exploded',
    description:
      'A senior’s desk flashed yellow, then pulsing red, then turned into a ticking bomb while you kept grinding other things. When the deadline bomb finally detonated across the floor, Kamrul Sir fired you on the spot for gross neglect of duty.',
    survivalTip:
      'Always click desks showing yellow ! or red !! alerts before they escalate into a bomb.',
    badgeIcon: '💣',
    facedCharacter: 'Senior Team',
  },
  ending_30: {
    id: 'ending_30',
    number: 30,
    title: 'Caught in Part-Time Job (Against Company Policy)',
    type: 'FIRED',
    subtitle: 'Too many side hustles & moonlighting on company time',
    description:
      'To survive Dhaka inflation, you kept taking part-time gigs after part-time gigs. Unfortunately, your exhausted eyes, IT Wi-Fi logs, and a leaked side-client invoice caught HR’s attention—Nusrat Apa terminated you immediately for violating the strict no-moonlighting company policy.',
    survivalTip:
      'Don’t spam part-time jobs—every side hustle increases your risk of getting caught against company policy.',
    badgeIcon: '🕵️',
    facedCharacter: 'Nusrat Apa',
  },
  ending_31: {
    id: 'ending_31',
    number: 31,
    title: 'Harassment by Manager',
    type: 'RESIGNED',
    subtitle: 'No paycheck is worth enduring abuse, intimidation, or silence.',
    description:
      'It started with demeaning remarks during late shifts, followed by intrusive after-hours messages and veiled threats that your annual appraisal depended on your silence. When senior leadership brushed aside the pattern to protect a revenue-bringing manager, you saved every screenshot and message, stood up for your dignity, and walked away on your own terms.',
    survivalTip:
      'Document every incident with dates and screenshots, confide in trusted allies, and remember: workplace harassment is never the employee’s fault. Leaving an unsafe environment is an act of self-respect.',
    badgeIcon: '🛡️',
    facedCharacter: 'Senior Management',
    isEasterEgg: true,
    tone: 'serious',
    easterEggHint: 'Secret: Late-hour office boundary encounter',
  },
  ending_32: {
    id: 'ending_32',
    number: 32,
    title: 'Fired for Being Sick',
    type: 'FIRED',
    subtitle: 'Terminated while recovering from a genuine medical emergency.',
    description:
      'After weeks of exhausting overtime, your body finally gave out. Despite notifying the team early and submitting valid doctor prescriptions advising strict bed rest, management dismissed your illness as "unreliable attendance" and handed out a termination notice before you had even recovered enough to return to your desk.',
    survivalTip:
      'No company owns your health. Keep written records of medical leave requests and approvals, know your labor rights, and prioritize recovery—a job can be replaced, your body cannot.',
    badgeIcon: '🩺',
    facedCharacter: 'HR & Management',
    isEasterEgg: true,
    tone: 'serious',
    easterEggHint: 'Secret: Pushing through dangerously low Health',
  },
  ending_33: {
    id: 'ending_33',
    number: 33,
    title: 'Thanos Snapped: Position Dusted',
    type: 'FIRED',
    subtitle: '"I don’t feel so good, Sir..." — 50% of the org chart vanished instantly.',
    description:
      'Midway through an urgent global town hall, the Chairman slipped on a gleaming Golden Synergy Gauntlet studded with six KPI gems. "Perfectly balanced, as all quarterly budgets should be," he whispered—and snapped. Half the office chairs, your office mug, your laptop, and your entire job title dissolved into golden cosmic dust.',
    survivalTip:
      'Even cosmic restructuring hits 50% of headcount at random—keep your Resistance Log high and your CV backed up off the planet.',
    badgeIcon: '🫰',
    facedCharacter: 'The Chairman (Gauntlet Mode)',
    isEasterEgg: true,
    tone: 'cosmic',
    easterEggHint: 'Secret: Six stones on your Position badge, or 50% balance',
  },
};
