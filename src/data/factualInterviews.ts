import type { DialogueNode } from '../types/game';

export const FACTUAL_INTERVIEW_QUESTION_POOL: DialogueNode[] = [
  {
    id: 'fiq_1',
    speaker: 'senior',
    speakerName: 'Sajid Bhaiya',
    speakerRole: 'Senior Team Lead',
    context: 'meeting',
    weather: 'sunny',
    text: 'You need to reconcile 5,000 vendor invoice rows with a master PO sheet where column positions may shift. Which Excel approach prevents silent mismatch errors?',
    choices: [
      {
        id: 'pass_xlookup_exact',
        label:
          '“Use XLOOKUP or INDEX-MATCH with exact match, unique IDs, and an IFNA audit column.”',
        effects: { bossFavor: 8, politics: 5 },
        replyText:
          'Exact match + unique key verification avoids shifted-column or duplicate bugs.',
        xpReward: 15,
      },
      {
        id: 'fail_eyeball_telbaji',
        label:
          '“Sir, apnar supervision-e amar eye-checking-i 100% accurate—formula lagbe na!”',
        effects: {},
        replyText: 'Eyeballing 5,000 rows and flattering the panel is risky!',
        xpReward: 0,
      },
      {
        id: 'fail_approx_vlookup',
        label:
          '“Just drag VLOOKUP with TRUE approximate match and round numbers nicely for the boss.”',
        effects: {},
        replyText: 'Approximate match on unsorted invoice IDs silently pulls wrong rows.',
        xpReward: 0,
      },
    ],
  },
  {
    id: 'fiq_2',
    speaker: 'hr',
    speakerName: 'Nusrat Apa',
    speakerRole: 'HR Manager',
    context: 'meeting',
    weather: 'sunny',
    text: 'Before releasing a ৳4,50,000 corporate vendor payment in Dhaka, which mandatory NBR & audit documents must be verified?',
    choices: [
      {
        id: 'pass_nbr_compliance',
        label:
          '“Approved PO, signed delivery challan, tax invoice with BIN/TIN, Mushak-6.3, and AIT/VDS deduction check.”',
        effects: { bossFavor: 8, politics: 5 },
        replyText:
          'Full 3-way match plus Mushak-6.3 and AIT/VDS checks keep audits clean.',
        xpReward: 15,
      },
      {
        id: 'fail_bypass_loyalty',
        label:
          '“If Kamrul Sir sends a WhatsApp voice note saying urgent, I pay first and collect papers later!”',
        effects: {},
        replyText: 'Bypassing Mushak-6.3 & PO controls causes immediate NBR audit failure.',
        xpReward: 0,
      },
      {
        id: 'fail_chanda_receipt',
        label:
          '“Just attach a handwritten bKash screenshot and trust the vendor’s word, Apa!”',
        effects: {},
        replyText: 'A personal bKash screenshot is not a compliant VAT/tax invoice.',
        xpReward: 0,
      },
    ],
  },
  {
    id: 'fiq_3',
    speaker: 'boss',
    speakerName: 'Kamrul Sir',
    speakerRole: 'Department Head',
    context: 'meeting',
    weather: 'sunny',
    text: 'Sales promised a client 4 weeks of scope to be delivered in 4 days. What is your professional response in the kickoff review?',
    choices: [
      {
        id: 'pass_phased_mvp',
        label:
          '“Map exact effort, propose a phased MVP for Day 4, and document quality & timeline tradeoffs in writing.”',
        effects: { bossFavor: 8, politics: 5 },
        replyText:
          'Transparent scoping and phased milestones protect both client trust and delivery.',
        xpReward: 15,
      },
      {
        id: 'fail_midnight_yes',
        label:
          '“‘Yes Sir, impossible is nothing!’ Then pull four all-nighters and pray nothing breaks.”',
        effects: {},
        replyText: 'Blindly overpromising leads to live client crashes.',
        xpReward: 0,
      },
      {
        id: 'fail_blame_sales',
        label:
          '“Stay silent now, ship buggy drafts on Day 4, and blame Sales during the escalation.”',
        effects: {},
        replyText: 'Hiding known timeline risks hurts the entire organization.',
        xpReward: 0,
      },
    ],
  },
  {
    id: 'fiq_4',
    speaker: 'boss',
    speakerName: 'Kamrul Sir',
    speakerRole: 'Department Head',
    context: 'meeting',
    weather: 'sunny',
    text: 'Ten minutes after emailing the Q3 revenue summary to the MD, you catch a formula error inflating revenue by 12%. What do you do?',
    choices: [
      {
        id: 'pass_transparent_fix',
        label:
          '“Send an immediate corrected revision, state the exact 12% variance & root cause, and apologize concisely.”',
        effects: { bossFavor: 9, politics: 5 },
        replyText:
          'Fast, factual correction stops bad executive decisions before they happen.',
        xpReward: 15,
      },
      {
        id: 'fail_hide_error',
        label:
          '“Quietly fix it next month hoping nobody notices—no need to embarrass the team.”',
        effects: {},
        replyText: 'Leaving inflated revenue uncorrected misleads board decisions.',
        xpReward: 0,
      },
      {
        id: 'fail_blame_intern',
        label:
          '“Say the intern edited the cell and praise Kamrul Sir’s leadership for spotting trends.”',
        effects: {},
        replyText: 'Scapegoating juniors with flattery fails integrity checks.',
        xpReward: 0,
      },
    ],
  },
  {
    id: 'fiq_5',
    speaker: 'senior',
    speakerName: 'Sajid Bhaiya',
    speakerRole: 'Senior Team Lead',
    context: 'meeting',
    weather: 'sunny',
    text: 'Monthly billed revenue is ৳5 Crore, operating costs are ৳4.6 Crore, and ৳60 Lakh of that revenue sits in overdue receivables. What is our real cash position this month?',
    choices: [
      {
        id: 'pass_cashflow_math',
        label:
          '“Only ৳4.4 Cr cash collected vs ৳4.6 Cr cost—we face a ৳20 Lakh net cash deficit despite paper profit.”',
        effects: { bossFavor: 8, politics: 5 },
        replyText:
          'Accrual profit (৳40L) != collected cash (-৳20L). Spot-on working capital math!',
        xpReward: 15,
      },
      {
        id: 'fail_paper_brag',
        label:
          '“৳5 Crore revenue means huge success! Under your leadership cash will magically double!”',
        effects: {},
        replyText: 'Confusing billed revenue with collected cash ignores the ৳20L shortfall.',
        xpReward: 0,
      },
      {
        id: 'fail_ignore_receivables',
        label:
          '“We made ৳40 Lakh profit—overdue client bills are accounting’s headache, not cashflow.”',
        effects: {},
        replyText: 'Uncollected receivables directly starve payroll and vendor cash.',
        xpReward: 0,
      },
    ],
  },
  {
    id: 'fiq_6',
    speaker: 'hr',
    speakerName: 'Nusrat Apa',
    speakerRole: 'HR Manager',
    context: 'meeting',
    weather: 'sunny',
    text: 'You get an email from "md-urgent@company-portal.co" demanding an immediate ৳2,00,000 vendor wire because the MD is boarding a flight. What is the right step?',
    choices: [
      {
        id: 'pass_phishing_verify',
        label:
          '“Verify the lookalike domain, refuse email-only authorization, confirm via known phone callback, and require dual approval.”',
        effects: { bossFavor: 9, politics: 5 },
        replyText:
          'Strict domain check + out-of-band callback stops BEC wire fraud cold.',
        xpReward: 15,
      },
      {
        id: 'fail_wire_obedience',
        label:
          '“Wire it within 5 minutes! When the MD commands, true loyalty never questions!”',
        effects: {},
        replyText: 'That was a lookalike phishing domain—company just lost ৳2,00,000!',
        xpReward: 0,
      },
      {
        id: 'fail_reply_email',
        label:
          '“Reply to the same email thread asking ‘Sir, confirm korben?’ before wiring.”',
        effects: {},
        replyText: 'Replying to the attacker’s thread verifies nothing!',
        xpReward: 0,
      },
    ],
  },
  {
    id: 'fiq_7',
    speaker: 'senior',
    speakerName: 'Sajid Bhaiya',
    speakerRole: 'Senior Team Lead',
    context: 'meeting',
    weather: 'sunny',
    text: 'Five teammates edit the same master financial workbook every day and formulas keep getting overwritten. How do you prevent #REF! breaks permanently?',
    choices: [
      {
        id: 'pass_workbook_controls',
        label:
          '“Separate raw inputs from protected formula sheets, use cloud Version History, and restrict master edit rights.”',
        effects: { bossFavor: 8, politics: 5 },
        replyText:
          'Protected formula ranges + versioned cloud control eliminate silent corruption.',
        xpReward: 15,
      },
      {
        id: 'fail_final_v9',
        label:
          '“Save copies named Master_Final_v9_BOSS_APPROVED_NEW.xlsx in WhatsApp every evening!”',
        effects: {},
        replyText: 'Email/WhatsApp file sprawl guarantees conflicting numbers.',
        xpReward: 0,
      },
      {
        id: 'fail_blame_teammates',
        label:
          '“Keep it open to everyone and screenshot Last Modified so you never take the blame.”',
        effects: {},
        replyText: 'Screenshot defense does not fix broken production spreadsheets.',
        xpReward: 0,
      },
    ],
  },
  {
    id: 'fiq_8',
    speaker: 'boss',
    speakerName: 'Kamrul Sir',
    speakerRole: 'Department Head',
    context: 'meeting',
    weather: 'sunny',
    text: 'We spent ৳3,00,000 on a Dhaka digital campaign. An agency boasts 200,000 likes, while sales brought 120 paid orders worth ৳2,40,000 gross revenue. How do you assess ROI?',
    choices: [
      {
        id: 'pass_cac_roi',
        label:
          '“Campaign is net-negative right now (CAC ৳2,500 vs ৳2,000 avg order); analyze margin, LTV, and funnel drop-offs.”',
        effects: { bossFavor: 8, politics: 5 },
        replyText:
          'Evaluating unit economics (CAC vs gross margin & LTV) beats vanity likes every time.',
        xpReward: 15,
      },
      {
        id: 'fail_vanity_likes',
        label:
          '“200,000 likes is viral! Sir’s brand vision won the whole internet this quarter!”',
        effects: {},
        replyText: 'Likes don’t pay payroll when CAC exceeds order value.',
        xpReward: 0,
      },
      {
        id: 'fail_hide_cost',
        label:
          '“Report only gross clicks and tell the MD the creative team worked super hard.”',
        effects: {},
        replyText: 'Masking negative ROI metrics fails analytical review.',
        xpReward: 0,
      },
    ],
  },
  {
    id: 'fiq_9',
    speaker: 'hr',
    speakerName: 'Nusrat Apa',
    speakerRole: 'HR Manager',
    context: 'meeting',
    weather: 'sunny',
    text: 'An old university friend working at a competitor offers to trade "unofficial salary & client pricing benchmarks" over coffee. How do you respond?',
    choices: [
      {
        id: 'pass_nda_refusal',
        label:
          '“Politely decline—proprietary pricing & payroll data are confidential under NDA and company ethics.”',
        effects: { bossFavor: 9, politics: 5 },
        replyText:
          'Protecting confidential pricing and employee data is non-negotiable.',
        xpReward: 15,
      },
      {
        id: 'fail_trade_gossip',
        label:
          '“Share rough ranges at the tong so you can bring back competitor gossip to impress the boss!”',
        effects: {},
        replyText: 'Leaking internal pricing & salary data violates NDA policy.',
        xpReward: 0,
      },
      {
        id: 'fail_blur_screenshot',
        label:
          '“Send cropped screenshots with ‘View Once’ on WhatsApp so there’s no trace.”',
        effects: {},
        replyText: 'View-Once leaks are still serious confidentiality breaches.',
        xpReward: 0,
      },
    ],
  },
  {
    id: 'fiq_10',
    speaker: 'senior',
    speakerName: 'Sajid Bhaiya',
    speakerRole: 'Senior Team Lead',
    context: 'meeting',
    weather: 'sunny',
    text: 'After a 45-minute service outage during peak billing, what must go into a proper post-incident report?',
    choices: [
      {
        id: 'pass_blameless_rca',
        label:
          '“Objective UTC/BST timeline, root technical cause, customer impact metrics, and preventive action items with owners & dates.”',
        effects: { bossFavor: 8, politics: 5 },
        replyText:
          'Structured RCA with measurable fixes prevents repeat outages.',
        xpReward: 15,
      },
      {
        id: 'fail_praise_boss_outage',
        label:
          '“Write two paragraphs praising how calmly management handled the crisis and promise harder work.”',
        effects: {},
        replyText: 'Flattery without root-cause remediation leaves the bug live.',
        xpReward: 0,
      },
      {
        id: 'fail_isp_excuse',
        label:
          '“Blame random Dhaka fiber cuts in one sentence and close the ticket immediately.”',
        effects: {},
        replyText: 'Dismissing incidents without evidence or preventive checks fails QA.',
        xpReward: 0,
      },
    ],
  },
  {
    id: 'fiq_11',
    speaker: 'boss',
    speakerName: 'Kamrul Sir',
    speakerRole: 'Department Head',
    context: 'meeting',
    weather: 'sunny',
    text: 'At 2:00 PM you have (A) a statutory regulatory filing due at 3:00 PM, (B) slide color tweaks for tomorrow’s sync, and (C) an optional tea chat. What comes first?',
    choices: [
      {
        id: 'pass_priority_impact',
        label:
          '“Complete the 3:00 PM regulatory filing first (highest deadline & penalty risk), notify stakeholders, then format tomorrow’s slides.”',
        effects: { bossFavor: 8, politics: 5 },
        replyText:
          'Prioritizing by hard deadline and business/compliance impact is exact.',
        xpReward: 15,
      },
      {
        id: 'fail_loudest_ping',
        label:
          '“Do whichever task Sajid Bhaiya pings loudest about on WhatsApp—visibility first!”',
        effects: {},
        replyText: 'Chasing noise over statutory deadlines risks heavy fines.',
        xpReward: 0,
      },
      {
        id: 'fail_slide_colors',
        label:
          '“Make the slides gorgeous first so Kamrul Sir likes the colors tomorrow.”',
        effects: {},
        replyText: 'Missing a hard 3 PM compliance deadline for slide colors fails triage.',
        xpReward: 0,
      },
    ],
  },
  {
    id: 'fiq_12',
    speaker: 'hr',
    speakerName: 'Nusrat Apa',
    speakerRole: 'HR Manager',
    context: 'meeting',
    weather: 'sunny',
    text: 'Final alignment—what do you expect regarding role clarity, working hours, and compensation in this organization?',
    choices: [
      {
        id: 'pass_merit_terms',
        label:
          '“Clear measurable KPIs, transparent salary aligned to role band, and structured hours with fair notice for urgent releases.”',
        effects: { bossFavor: 8, politics: 6 },
        replyText:
          'Clear expectations, accountable KPIs, and sustainable hours pass the review!',
        xpReward: 15,
      },
      {
        id: 'fail_free_family_telbaji',
        label:
          '“Salary zero holeo cholbe Apa—we are a family! I will even pay Sir’s DESCO bills at 2 AM!”',
        effects: {},
        replyText: 'This panel rejects sycophancy—we hire on professional clarity.',
        xpReward: 0,
      },
      {
        id: 'fail_flatter_panel',
        label:
          '“Just being near such visionary leaders is my real salary, Sir/Apa!”',
        effects: {},
        replyText: 'Empty flattery does not pass this interview panel.',
        xpReward: 0,
      },
    ],
  },
];
