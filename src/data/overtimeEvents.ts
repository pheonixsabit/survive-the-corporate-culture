import type { Language } from '../i18n/types';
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
  isRigidCompany: boolean,
  lang: Language = 'banglish'
): Scenario {
  const isBn = lang === 'bn';
  const endTimeLabel = isBn
    ? extraHours === 1
      ? 'সন্ধ্যা ৭:০০'
      : 'রাত ৮:০০'
    : extraHours === 1
    ? '7:00 PM'
    : '8:00 PM';
  const compBdt = extraHours === 1 ? 500 : 1000;
  const compStr = compBdt.toLocaleString();
  const sanityCost = extraHours === 1 ? -8 : -14;
  const xpGain = extraHours === 1 ? 15 : 25;

  const speakerName = isBn ? 'কামরুল স্যার' : 'Kamrul Sir';
  const speakerRole = isBn ? 'ডিপার্টমেন্ট হেড' : 'Department Head';

  if (isRigidCompany) {
    return {
      id: `sixpm_rigid_emg_${extraHours}h_${company.id}`,
      title: isBn
        ? `${endTimeLabel} পেইড ইমার্জেন্সি`
        : `${endTimeLabel} Paid Emergency`,
      minRank: 0,
      startNodeId: 'n1',
      nodes: {
        n1: {
          id: 'n1',
          speaker: 'boss',
          speakerName,
          speakerRole,
          context: 'office',
          weather: 'night',
          text: isBn
            ? `দুঃখিত — ${company.name}-এ বিরল ক্লায়েন্ট ইমার্জেন্সি পড়েছে। ${endTimeLabel} পর্যন্ত থাকতে পারবেন? ওভারটাইম পে: ৳${compStr}।`
            : `Sorry — rare client emergency at ${company.name}. Can you stay till ${endTimeLabel}? Overtime pay: ৳${compStr}.`,
          choices: [
            {
              id: `rigid_accept_${extraHours}h`,
              label: isBn
                ? `“জ্বী স্যার, ${endTimeLabel} পর্যন্ত থাকছি (+৳${compStr})।”`
                : `“Sure, stay till ${endTimeLabel} (+৳${compStr}).”`,
              effects: {
                walletBdt: compBdt,
                bossFavor: extraHours === 1 ? 6 : 10,
                sanity: sanityCost + 3,
              },
              replyText: isBn
                ? 'পেইড ওভারটাইম লগ হয়েছে। সাহায্য করার জন্য ধন্যবাদ, কাল দেখা হবে!'
                : 'Paid OT logged. Thanks for covering, see you tomorrow!',
              xpReward: xpGain,
            },
            {
              id: `rigid_decline_${extraHours}h`,
              label: isBn
                ? '“আজ রাতে কাজ আছে — সন্ধ্যা ৬:০০ টায় লগ অফ করছি।”'
                : '“Busy tonight — logging off at 6:00 PM.”',
              effects: {
                sanity: 4,
              },
              replyText: isBn
                ? 'কোনো সমস্যা নেই — আমরা আপনার সময়কে সম্মান করি। শুভ সন্ধ্যা!'
                : 'No problem at all — we respect your time. Have a good evening!',
              xpReward: 5,
            },
          ],
        },
      },
    };
  }

  const isForcedTone = company.cultureTier === 'hell';

  const standardOneHourLines = isBn
    ? [
        'এখনই সন্ধ্যা ৬টা? আর একটা ছোট ফাইল আছে — সন্ধ্যা ৭টা পর্যন্ত থাকো।',
        'একটা অনুরোধ: যাওয়ার আগে আর এক ঘণ্টা, ৭টা পর্যন্ত থেকে যাও।',
        'এমডি ১ পাতার একটা পরিবর্তন চেয়েছেন। ঠিক সন্ধ্যা ৭টায় ডেস্ক চেক!',
      ]
    : [
        '6:00 PM already? Just one quick file — stay till 7:00 PM.',
        'Quick favor: stay one extra hour till 7:00 PM before leaving.',
        'MD wants a 1-page tweak. Desk check at 7:00 PM sharp!',
      ];

  const standardTwoHourLines = isBn
    ? [
        'বাস বাতিল করো — জরুরি প্রেজেন্টেশন বাকি। রাত ৮টার আগে কেউ বের হবে না।',
        'সারপ্রাইজ রিভিউ! রাত ৮টা পর্যন্ত দুই ঘণ্টা থেকে সব গুছিয়ে দাও।',
        'বড় ক্লায়েন্ট মেসেজ দিয়েছে। আজ রাত ৮টা পর্যন্ত থাকতেই হবে।',
      ]
    : [
        'Cancel your bus — urgent deck due. Nobody leaves before 8:00 PM.',
        'Surprise review! Stay two hours till 8:00 PM and wrap it up.',
        'Big client just pinged. Need you locked in till 8:00 PM tonight.',
      ];

  const linePool =
    extraHours === 1 ? standardOneHourLines : standardTwoHourLines;
  const promptText = isForcedTone
    ? isBn
      ? `এখানে সন্ধ্যা ৬টায় কেউ ব্যাগ গোছায় না! ${endTimeLabel} পর্যন্ত বসে কাজ করো।`
      : `Nobody packs up at 6:00 PM here! Sit back down until ${endTimeLabel}.`
    : linePool[Math.floor(Math.random() * linePool.length)];

  return {
    id: `sixpm_ot_${extraHours}h_${company.id}`,
    title: isBn
      ? `সন্ধ্যা ৬:০০ → ${endTimeLabel} পর্যন্ত থাকুন`
      : `6:00 PM → Stay Till ${endTimeLabel}`,
    minRank: 0,
    startNodeId: 'n1',
    nodes: {
      n1: {
        id: 'n1',
        speaker: 'boss',
        speakerName,
        speakerRole,
        context: 'office',
        weather: 'night',
        text: promptText,
        choices: [
          {
            id: `ot_stay_${extraHours}h`,
            label: isForcedTone
              ? isBn
                ? `“জ্বী স্যার, ${endTimeLabel} পর্যন্ত থাকছি।”`
                : `“Yes Sir, staying till ${endTimeLabel}.”`
              : isBn
              ? `“ঠিক আছে স্যার, ${endTimeLabel} পর্যন্ত থেকে শেষ করছি।”`
              : `“Okay Sir, I’ll stay till ${endTimeLabel}.”`,
            effects: {
              bossFavor: extraHours === 1 ? 8 : 12,
              sanity: sanityCost,
            },
            replyText: isBn
              ? `${endTimeLabel} পর্যন্ত আটকে গেলাম। কফি লাগবে।`
              : `Locked in till ${endTimeLabel}. Coffee time.`,
            xpReward: xpGain,
          },
          {
            id: `ot_pushback_${extraHours}h`,
            label: isForcedTone
              ? isBn
                ? '“তাও সন্ধ্যা ৬:০০ টায় বেরিয়ে যাবো।”'
                : '“Leave at 6:00 PM anyway.”'
              : isBn
              ? '“বাসা অনেক দূর স্যার — কাল সকাল ৯টায় প্রথমেই শেষ করে দেবো।”'
              : '“Long commute Sir — I’ll finish first thing 9 AM.”',
            effects: {
              bossFavor: extraHours === 1 ? -8 : -12,
              sanity: 6,
            },
            replyText: isBn
              ? 'ঝুঁকিপূর্ণ সিদ্ধান্ত, তবে আজকের সন্ধ্যাটা বাঁচলো।'
              : 'Risky exit, but your evening is saved.',
            xpReward: 5,
          },
        ],
      },
    },
  };
}
