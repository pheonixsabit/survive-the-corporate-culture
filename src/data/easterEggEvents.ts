import { Scenario } from '../types/game';

/**
 * Dedicated Easter Egg scenarios (kept separate from regular SCENARIOS so
 * they only trigger via controlled Easter Egg odds or secret interactions).
 */
export const EASTER_EGG_HARASSMENT_SCENARIO: Scenario = {
  id: 'sc_ee_harassment',
  title: 'Unacceptable Boundary Crossing',
  minRank: 0,
  startNodeId: 'n1',
  nodes: {
    n1: {
      id: 'n1',
      speaker: 'boss',
      speakerName: 'Senior Manager',
      speakerRole: 'Department Manager',
      context: 'office',
      weather: 'night',
      text: 'It is past office hours and the floor is mostly empty. Your manager closes the cabin door, makes demeaning personal remarks, and drops a blunt warning: "Your confirmation and next appraisal go through my desk. Stay quiet and stay cooperative."',
      choices: [
        {
          id: 'c_ee_harass_stand',
          label:
            'Document the behavior, refuse the intimidation, and file a formal report',
          hint: 'Stand firm (May trigger Secret Ending #31)',
          effects: { sanity: -12, politics: -10 },
          triggerEndingId: 'ending_31',
          replyText:
            'I will not tolerate intimidation or misconduct. I am documenting this incident and leaving.',
        },
        {
          id: 'c_ee_harass_witness',
          label:
            'Leave the room immediately, log the date, and bring a witness to HR',
          hint: 'Protect yourself & escalate safely',
          effects: { sanity: -10, bossFavor: -12 },
          xpReward: 40,
          replyText:
            'This conversation is over. Please keep all work communication strictly professional and in writing.',
        },
      ],
    },
  },
};

export const EASTER_EGG_SICK_FIRED_SCENARIO: Scenario = {
  id: 'sc_ee_sick_fired',
  title: 'Medical Emergency & Sick Leave Pressure',
  minRank: 0,
  startNodeId: 'n1',
  nodes: {
    n1: {
      id: 'n1',
      speaker: 'hr',
      speakerName: 'HR Representative',
      speakerRole: 'Human Resources',
      context: 'office',
      weather: 'rain',
      text: 'You are struggling with a serious illness at your desk, holding a signed doctor’s prescription advising immediate bed rest. HR stops by and warns quietly: "Management has flagged your medical absence request as unreliable attendance during a deadline week."',
      choices: [
        {
          id: 'c_ee_sick_rest',
          label:
            'Submit your doctor’s prescription and take the medical rest you need',
          hint: 'Prioritize health (May trigger Secret Ending #32)',
          effects: { sanity: 15, bossFavor: -20 },
          triggerEndingId: 'ending_32',
          replyText:
            'I have submitted my doctor’s prescription and followed the proper notice process. My health comes first.',
        },
        {
          id: 'c_ee_sick_stay',
          label:
            'Force yourself to stay at your desk despite the doctor’s warning',
          hint: 'Health -18, Boss Favor +5',
          effects: { sanity: -18, bossFavor: 5 },
          xpReward: 25,
          replyText:
            'I will try to finish the urgent deliverable today, though I urgently need recovery time afterward.',
        },
      ],
    },
  },
};

export const EASTER_EGG_THANOS_SCENARIO: Scenario = {
  id: 'sc_ee_thanos_snap',
  title: 'The Infinity Synergy Town Hall',
  minRank: 0,
  startNodeId: 'n1',
  nodes: {
    n1: {
      id: 'n1',
      speaker: 'boss',
      speakerName: 'The Chairman',
      speakerRole: 'Global Board (Gauntlet Mode)',
      context: 'meeting',
      weather: 'night',
      text: 'An emergency holographic board call hijacks every monitor on the floor! The Chairman raises a glowing Golden Synergy Gauntlet studded with six KPI gems: "Headcount has grown out of control. Perfectly balanced, as all Q4 budgets should be. In 5 seconds, I am snapping 50% of designations into dust."',
      choices: [
        {
          id: 'c_ee_thanos_snap',
          label: 'Present your perfectly balanced KPIs to the Chairman',
          hint: 'Triggers Secret Ending #33',
          effects: { bossFavor: -10 },
          triggerEndingId: 'ending_33',
          replyText:
            'Sir, my spreadsheets are perfectly balanced—wait, why is my keyboard turning to dust?!',
        },
        {
          id: 'c_ee_thanos_duck',
          label:
            'Dive under the table and pull the router plug before the snap',
          hint: 'Sanity -10, Politics +10, +50 XP',
          effects: { sanity: -10, politics: 10 },
          xpReward: 50,
          replyText:
            'If the Zoom drops before he snaps, my headcount survives Q4!',
        },
      ],
    },
  },
};
