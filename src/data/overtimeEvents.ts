import type { CompanyProfile, Scenario } from '../types/game';

export type SixPmOutcome = 'leave_6pm' | 'stay_7pm' | 'stay_8pm';

/**
 * Full uniform randomizer across the 3 end-of-day outcomes:
 * - 'leave_6pm': clock out at 6:00 PM straight into next day
 * - 'stay_7pm': manager asks/forces +1 hr stay (until 7:00 PM)
 * - 'stay_8pm': manager asks/forces +2 hrs stay (until 8:00 PM)
 */
export function rollSixPmOutcome(): SixPmOutcome {
  const outcomes: readonly SixPmOutcome[] = [
    'leave_6pm',
    'stay_7pm',
    'stay_8pm',
  ];
  return outcomes[Math.floor(Math.random() * outcomes.length)];
}

export function buildOvertimeScenario(
  company: CompanyProfile,
  extraHours: 1 | 2,
  isRigidCompany: boolean
): Scenario {
  const endTimeLabel = extraHours === 1 ? '7:00 PM' : '8:00 PM';
  const compBdt = extraHours === 1 ? 500 : 1000;
  const sanityCost = extraHours === 1 ? -8 : -14;
  const xpGain = extraHours === 1 ? 15 : 25;

  if (isRigidCompany) {
    return {
      id: `sixpm_rigid_emg_${extraHours}h_${company.id}`,
      title: `${endTimeLabel} Paid Emergency`,
      minRank: 0,
      startNodeId: 'n1',
      nodes: {
        n1: {
          id: 'n1',
          speaker: 'boss',
          speakerName: 'Kamrul Sir',
          speakerRole: 'Department Head',
          context: 'office',
          weather: 'night',
          text: `Sorry — rare client emergency at ${company.name}. Can you stay till ${endTimeLabel}? Overtime pay: ৳${compBdt.toLocaleString()}.`,
          choices: [
            {
              id: `rigid_accept_${extraHours}h`,
              label: `“Sure, stay till ${endTimeLabel} (+৳${compBdt.toLocaleString()}).”`,
              effects: {
                walletBdt: compBdt,
                bossFavor: extraHours === 1 ? 6 : 10,
                sanity: sanityCost + 3,
              },
              replyText: `Paid OT logged. Thanks for covering, see you tomorrow!`,
              xpReward: xpGain,
            },
            {
              id: `rigid_decline_${extraHours}h`,
              label: '“Busy tonight — logging off at 6:00 PM.”',
              effects: {
                sanity: 4,
              },
              replyText: 'No problem at all — we respect your time. Have a good evening!',
              xpReward: 5,
            },
          ],
        },
      },
    };
  }

  const isForcedTone = company.cultureTier === 'hell';
  const standardOneHourLines = [
    `6:00 PM already? Just one quick file — stay till 7:00 PM.`,
    `Quick favor: stay one extra hour till 7:00 PM before leaving.`,
    `MD wants a 1-page tweak. Desk check at 7:00 PM sharp!`,
  ];
  const standardTwoHourLines = [
    `Cancel your bus — urgent deck due. Nobody leaves before 8:00 PM.`,
    `Surprise review! Stay two hours till 8:00 PM and wrap it up.`,
    `Big client just pinged. Need you locked in till 8:00 PM tonight.`,
  ];
  const linePool =
    extraHours === 1 ? standardOneHourLines : standardTwoHourLines;
  const promptText = isForcedTone
    ? `Nobody packs up at 6:00 PM here! Sit back down until ${endTimeLabel}.`
    : linePool[Math.floor(Math.random() * linePool.length)];

  return {
    id: `sixpm_ot_${extraHours}h_${company.id}`,
    title: `6:00 PM → Stay Till ${endTimeLabel}`,
    minRank: 0,
    startNodeId: 'n1',
    nodes: {
      n1: {
        id: 'n1',
        speaker: 'boss',
        speakerName: 'Kamrul Sir',
        speakerRole: 'Department Head',
        context: 'office',
        weather: 'night',
        text: promptText,
        choices: [
          {
            id: `ot_stay_${extraHours}h`,
            label: isForcedTone
              ? `“Yes Sir, staying till ${endTimeLabel}.”`
              : `“Okay Sir, I’ll stay till ${endTimeLabel}.”`,
            effects: {
              bossFavor: extraHours === 1 ? 8 : 12,
              sanity: sanityCost,
            },
            replyText: `Locked in till ${endTimeLabel}. Coffee time.`,
            xpReward: xpGain,
          },
          {
            id: `ot_pushback_${extraHours}h`,
            label: isForcedTone
              ? '“Leave at 6:00 PM anyway.”'
              : '“Long commute Sir — I’ll finish first thing 9 AM.”',
            effects: {
              bossFavor: extraHours === 1 ? -8 : -12,
              sanity: 6,
            },
            replyText: 'Risky exit, but your evening is saved.',
            xpReward: 5,
          },
        ],
      },
    },
  };
}
