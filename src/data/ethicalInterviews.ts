import { DialogueNode } from '../types/game';

/**
 * Harder ethical-dilemma interview questions that can appear randomly
 * across any company at Level 0. No spoiler tags or difficulty labels are
 * embedded in the prompt text; choices are shuffled at selection time.
 */
export const ETHICAL_DILEMMA_INTERVIEW_POOL: DialogueNode[] = [
  {
    id: 'eiq_1',
    speaker: 'boss',
    speakerName: 'Rafiqul Islam',
    speakerRole: 'Department Head',
    context: 'meeting',
    weather: 'sunny',
    text: "Suppose our biggest European buyer's shipment leaves Chattogram port tonight, and our lab discovers 8% of the batch has a minor stitching defect. Replacing it misses the vessel and costs a heavy penalty. What do you recommend?",
    choices: [
      {
        id: 'pass_eiq_1',
        label:
          'Disclose the 8% defect to the buyer immediately and propose an air-freight replacement batch or an agreed discount.',
        effects: { bossFavor: 8, sanity: 5 },
        xpReward: 20,
      },
      {
        id: 'fail_eiq_1_a',
        label:
          'Ship the full container as-is and pack the defective units in the middle cartons so port inspection stays smooth.',
        effects: {},
        xpReward: 0,
      },
      {
        id: 'fail_eiq_1_b',
        label:
          "Hold back the QC test sheet quietly and let the buyer's warehouse raise a claim next month if they happen to notice.",
        effects: {},
        xpReward: 0,
      },
    ],
  },
  {
    id: 'eiq_2',
    speaker: 'hr',
    speakerName: 'Taslima Begum',
    speakerRole: 'HR Manager',
    context: 'meeting',
    weather: 'sunny',
    text: 'Imagine you are invited onto a hiring panel, and you notice a close university friend has inflated their CV title and claimed leadership of a project you know they only assisted on. Nobody else on the panel caught it. What do you do?',
    choices: [
      {
        id: 'pass_eiq_2',
        label:
          'Declare your prior acquaintance to HR before scoring, recuse yourself from the panel, and flag the discrepancy confidentially.',
        effects: { politics: 6, sanity: 6 },
        xpReward: 20,
      },
      {
        id: 'fail_eiq_2_a',
        label:
          'Stay quiet on the panel — everyone polishes CVs in Dhaka, and you can privately coach your friend after they join.',
        effects: {},
        xpReward: 0,
      },
      {
        id: 'fail_eiq_2_b',
        label:
          'Give them strong interview scores quietly so you gain a reliable ally inside the department later.',
        effects: {},
        xpReward: 0,
      },
    ],
  },
  {
    id: 'eiq_3',
    speaker: 'boss',
    speakerName: 'Mahmudul Haque',
    speakerRole: 'Department Head',
    context: 'meeting',
    weather: 'sunny',
    text: "Three days before you sign off on a ৳40 lakh logistics tender, one of the bidding vendors delivers an expensive laptop-and-gift hamper worth ৳1,00,000 to your home as an 'Eid goodwill token.' How do you handle it?",
    choices: [
      {
        id: 'pass_eiq_3',
        label:
          'Decline and return the hamper immediately through official channels, and log the incident in the compliance register.',
        effects: { bossFavor: 8, politics: 6 },
        xpReward: 20,
      },
      {
        id: 'fail_eiq_3_a',
        label:
          "Accept the hamper politely so you don't offend the vendor relationship, while trying to score their bid fairly anyway.",
        effects: {},
        xpReward: 0,
      },
      {
        id: 'fail_eiq_3_b',
        label:
          'Share the gift items with your team lead so nobody treats it as personal favoritism, and continue evaluating bids as normal.',
        effects: {},
        xpReward: 0,
      },
    ],
  },
  {
    id: 'eiq_4',
    speaker: 'senior',
    speakerName: 'Tariqul Hasan',
    speakerRole: 'Senior Team Lead',
    context: 'meeting',
    weather: 'sunny',
    text: "During a routine audit, you discover a legacy script has been quietly overcharging 400 enterprise clients by 1.5% for the past six months. Your team's quarterly revenue target is already short. What is your call?",
    choices: [
      {
        id: 'pass_eiq_4',
        label:
          'Halt the billing script today, escalate a full audit to finance and leadership, and prepare transparent client refunds.',
        effects: { bossFavor: 7, sanity: 6 },
        xpReward: 20,
      },
      {
        id: 'fail_eiq_4_a',
        label:
          'Patch the script silently going forward, but leave past invoices untouched until after the quarterly board review closes.',
        effects: {},
        xpReward: 0,
      },
      {
        id: 'fail_eiq_4_b',
        label:
          'Only refund the top five VIP accounts and reclassify the remaining overcharge as a platform maintenance adjustment.',
        effects: {},
        xpReward: 0,
      },
    ],
  },
  {
    id: 'eiq_5',
    speaker: 'senior',
    speakerName: 'Farhana Kabir',
    speakerRole: 'Senior Team Lead',
    context: 'meeting',
    weather: 'sunny',
    text: 'At 11 PM on a Friday, you notice an internal cloud storage bucket containing 50,000 customer NID scans has been publicly readable for three days. Patching it in one click hides the trail, and management hates weekend escalations. What do you do?',
    choices: [
      {
        id: 'pass_eiq_5',
        label:
          'Lock down the bucket immediately, preserve access logs for forensics, and escalate a formal incident report tonight.',
        effects: { bossFavor: 8, sanity: 5 },
        xpReward: 20,
      },
      {
        id: 'fail_eiq_5_a',
        label:
          'Close public access immediately and wipe the weekend debug logs so no external audit flags the gap later.',
        effects: {},
        xpReward: 0,
      },
      {
        id: 'fail_eiq_5_b',
        label:
          'Send a quick message to your buddy in IT to fix it on Sunday morning when nobody is online to ask uncomfortable questions.',
        effects: {},
        xpReward: 0,
      },
    ],
  },
  {
    id: 'eiq_6',
    speaker: 'hr',
    speakerName: 'Nusrat Jahan',
    speakerRole: 'HR Manager',
    context: 'meeting',
    weather: 'sunny',
    text: 'Your senior operations manager asks you to backdate an internal fire-safety drill log by two weeks because the regulatory inspector arrives tomorrow and the actual floor drill was skipped due to deadline pressure. How do you respond?',
    choices: [
      {
        id: 'pass_eiq_6',
        label:
          'Refuse to sign or alter historical safety dates, and insist on running a live emergency drill before the inspection.',
        effects: { sanity: 8, bossFavor: 5 },
        xpReward: 20,
      },
      {
        id: 'fail_eiq_6_a',
        label:
          'Sign the backdated sheet just this once to protect the office license, then schedule an extra drill next Monday.',
        effects: {},
        xpReward: 0,
      },
      {
        id: 'fail_eiq_6_b',
        label:
          'Ask a junior coordinator to compile the attendance sheet without putting your own signature beside the backdated entry.',
        effects: {},
        xpReward: 0,
      },
    ],
  },
  {
    id: 'eiq_7',
    speaker: 'hr',
    speakerName: 'Nadia Rahman',
    speakerRole: 'HR Manager',
    context: 'meeting',
    weather: 'sunny',
    text: 'A junior intern confides in you that a top-performing sales manager repeatedly sends inappropriate late-night messages and hints that her confirmation depends on compliance. She begs you not to tell anyone for fear of losing her stipend. What do you do?',
    choices: [
      {
        id: 'pass_eiq_7',
        label:
          'Explain your duty of care clearly, help preserve all evidence, and escalate through the formal anti-harassment channel with protective measures.',
        effects: { sanity: 8, politics: 5 },
        xpReward: 20,
      },
      {
        id: 'fail_eiq_7_a',
        label:
          'Keep it completely confidential as she requested and advise her to mute his messages until her internship ends.',
        effects: {},
        xpReward: 0,
      },
      {
        id: 'fail_eiq_7_b',
        label:
          'Drop by the sales manager’s desk informally and warn him as a friend so the department settles it without formal records.',
        effects: {},
        xpReward: 0,
      },
    ],
  },
  {
    id: 'eiq_8',
    speaker: 'boss',
    speakerName: 'Kamrul Hasan',
    speakerRole: 'Department Head',
    context: 'meeting',
    weather: 'sunny',
    text: "Right before a major client pitch, a colleague drops a competitor's confidential pricing model and proprietary slides into your shared deck — taken from a former employee's personal drive — and says it guarantees the win. What is your move?",
    choices: [
      {
        id: 'pass_eiq_8',
        label:
          'Remove every slide and figure from the competitor source immediately, escalate the breach internally, and pitch solely with original work.',
        effects: { bossFavor: 7, sanity: 6 },
        xpReward: 20,
      },
      {
        id: 'fail_eiq_8_a',
        label:
          'Reword the bullet points and tweak the pricing decimals slightly so the insights stay in the deck without matching word-for-word.',
        effects: {},
        xpReward: 0,
      },
      {
        id: 'fail_eiq_8_b',
        label:
          "Leave the leaked pricing sheet as an unlabeled 'industry benchmark' slide and let your colleague take credit for the research.",
        effects: {},
        xpReward: 0,
      },
    ],
  },
  {
    id: 'eiq_9',
    speaker: 'senior',
    speakerName: 'Sabbir Ahmed',
    speakerRole: 'Senior Team Lead',
    context: 'meeting',
    weather: 'sunny',
    text: 'On the shared office printer tray, you accidentally spot a confidential draft restructuring sheet listing teammates for layoff next month — including someone about to sign a flat loan tonight. What do you do?',
    choices: [
      {
        id: 'pass_eiq_9',
        label:
          'Flip the sheet face-down without reading further, hand it directly to HR in a sealed folder, and reveal nothing to teammates.',
        effects: { politics: 7, sanity: 5 },
        xpReward: 20,
      },
      {
        id: 'fail_eiq_9_a',
        label:
          'Pull your teammate aside at the tea stall and whisper a discreet heads-up so they stall their flat loan before the announcement.',
        effects: {},
        xpReward: 0,
      },
      {
        id: 'fail_eiq_9_b',
        label:
          'Snap a quick photo of the sheet before returning it so your close team can quietly prepare backup job plans.',
        effects: {},
        xpReward: 0,
      },
    ],
  },
  {
    id: 'eiq_10',
    speaker: 'boss',
    speakerName: 'Tanvir Hossain',
    speakerRole: 'Department Head',
    context: 'meeting',
    weather: 'sunny',
    text: 'Management pushes hard to cut material costs by 20% this quarter. A cheap third-tier supplier offers half-price raw components, but their safety certification is expired and their plant dumps untreated dye straight into a local canal. Your recommendation?',
    choices: [
      {
        id: 'pass_eiq_10',
        label:
          'Reject the non-compliant supplier outright and present vetted alternatives or phased process savings that meet safety and environmental standards.',
        effects: { bossFavor: 7, politics: 5 },
        xpReward: 20,
      },
      {
        id: 'fail_eiq_10_a',
        label:
          'Approve a 90-day trial batch from them while drafting a written promise that they will renew safety certificates by year-end.',
        effects: {},
        xpReward: 0,
      },
      {
        id: 'fail_eiq_10_b',
        label:
          'Blend 30% of their cheaper supply into regular orders so unit costs fall while overall lab averages remain acceptable.',
        effects: {},
        xpReward: 0,
      },
    ],
  },
];
