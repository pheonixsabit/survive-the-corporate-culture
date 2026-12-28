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
  lang: Language = 'en'
): Scenario {
  const endTimeLabel =
    lang === 'bn'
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

  const speakerName = lang === 'bn' ? 'কামরুল স্যার' : 'Kamrul Sir';
  const speakerRole =
    lang === 'bn' ? 'ডিপার্টমেন্ট হেড' : 'Department Head';

  if (isRigidCompany) {
    const title =
      lang === 'bn'
        ? `${endTimeLabel} পেইড ইমার্জেন্সি`
        : lang === 'banglish'
        ? `${endTimeLabel} Paid Emergency`
        : `${endTimeLabel} Paid Emergency`;

    const text =
      lang === 'bn'
        ? `দুঃখিত — ${company.name}-এ বিরল ক্লায়েন্ট ইমার্জেন্সি পড়েছে। ${endTimeLabel} পর্যন্ত থাকতে পারবেন? ওভারটাইম পে: ৳${compStr}।`
        : lang === 'banglish'
        ? `Sorry — ${company.name}-e rare client emergency poreche. ${endTimeLabel} porjonto thakte parbe? Overtime pay: ৳${compStr}.`
        : `Sorry — rare client emergency at ${company.name}. Can you stay till ${endTimeLabel}? Overtime pay: ৳${compStr}.`;

    const acceptLabel =
      lang === 'bn'
        ? `“জ্বী স্যার, ${endTimeLabel} পর্যন্ত থাকছি (+৳${compStr})।”`
        : lang === 'banglish'
        ? `“Ji Sir, ${endTimeLabel} porjonto thakchi (+৳${compStr}).”`
        : `“Sure, stay till ${endTimeLabel} (+৳${compStr}).”`;

    const acceptReply =
      lang === 'bn'
        ? 'পেইড ওভারটাইম লগ হয়েছে। সাহায্য করার জন্য ধন্যবাদ, কাল দেখা হবে!'
        : lang === 'banglish'
        ? 'Paid OT log hoyeche. Cover korar jonno thanks, kal dekha hobe!'
        : 'Paid OT logged. Thanks for covering, see you tomorrow!';

    const declineLabel =
      lang === 'bn'
        ? '“আজ রাতে কাজ আছে — সন্ধ্যা ৬:০০ টায় লগ অফ করছি।”'
        : lang === 'banglish'
        ? '“Aj raate busy — 6:00 PM-e log off korchi.”'
        : '“Busy tonight — logging off at 6:00 PM.”';

    const declineReply =
      lang === 'bn'
        ? 'কোনো সমস্যা নেই — আমরা আপনার সময়কে সম্মান করি। শুভ সন্ধ্যা!'
        : lang === 'banglish'
        ? 'Kono shomoshya nei — amra tomar shomoy-ke respect kori. Bhalo theko!'
        : 'No problem at all — we respect your time. Have a good evening!';

    return {
      id: `sixpm_rigid_emg_${extraHours}h_${company.id}`,
      title,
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
          text,
          choices: [
            {
              id: `rigid_accept_${extraHours}h`,
              label: acceptLabel,
              effects: {
                walletBdt: compBdt,
                bossFavor: extraHours === 1 ? 6 : 10,
                sanity: sanityCost + 3,
              },
              replyText: acceptReply,
              xpReward: xpGain,
            },
            {
              id: `rigid_decline_${extraHours}h`,
              label: declineLabel,
              effects: {
                sanity: 4,
              },
              replyText: declineReply,
              xpReward: 5,
            },
          ],
        },
      },
    };
  }

  const isForcedTone = company.cultureTier === 'hell';

  const standardOneHourLines =
    lang === 'bn'
      ? [
          'এখনই সন্ধ্যা ৬টা? আর একটা ছোট ফাইল আছে — সন্ধ্যা ৭টা পর্যন্ত থাকো।',
          'একটা অনুরোধ: যাওয়ার আগে আর এক ঘণ্টা, ৭টা পর্যন্ত থেকে যাও।',
          'এমডি ১ পাতার একটা পরিবর্তন চেয়েছেন। ঠিক সন্ধ্যা ৭টায় ডেস্ক চেক!',
        ]
      : lang === 'banglish'
      ? [
          'Ekhoni 6 PM? Ar ekta choto file ache — 7:00 PM porjonto thako.',
          'Ekta favor: jawar age ar ek ghonta, 7:00 PM porjonto theke jao.',
          'MD 1-page tweak cheyechen. 7:00 PM sharp desk check hobe!',
        ]
      : [
          '6:00 PM already? Just one quick file — stay till 7:00 PM.',
          'Quick favor: stay one extra hour till 7:00 PM before leaving.',
          'MD wants a 1-page tweak. Desk check at 7:00 PM sharp!',
        ];

  const standardTwoHourLines =
    lang === 'bn'
      ? [
          'বাস বাতিল করো — জরুরি প্রেজেন্টেশন বাকি। রাত ৮টার আগে কেউ বের হবে না।',
          'সারপ্রাইজ রিভিউ! রাত ৮টা পর্যন্ত দুই ঘণ্টা থেকে সব গুছিয়ে দাও।',
          'বড় ক্লায়েন্ট মেসেজ দিয়েছে। আজ রাত ৮টা পর্যন্ত থাকতেই হবে।',
        ]
      : lang === 'banglish'
      ? [
          'Bus cancel koro — urgent deck baki. 8:00 PM-er age keu ber hobe na.',
          'Surprise review! 8:00 PM porjonto dui ghonta theke wrap up koro.',
          'Boro client ping diyeche. Aj raat 8:00 PM porjonto thaktei hobe.',
        ]
      : [
          'Cancel your bus — urgent deck due. Nobody leaves before 8:00 PM.',
          'Surprise review! Stay two hours till 8:00 PM and wrap it up.',
          'Big client just pinged. Need you locked in till 8:00 PM tonight.',
        ];

  const linePool =
    extraHours === 1 ? standardOneHourLines : standardTwoHourLines;
  const promptText = isForcedTone
    ? lang === 'bn'
      ? `এখানে সন্ধ্যা ৬টায় কেউ ব্যাগ গোছায় না! ${endTimeLabel} পর্যন্ত বসে কাজ করো।`
      : lang === 'banglish'
      ? `Ekhane 6:00 PM-e keu bag gochay na! ${endTimeLabel} porjonto boshe kaaj koro.`
      : `Nobody packs up at 6:00 PM here! Sit back down until ${endTimeLabel}.`
    : linePool[Math.floor(Math.random() * linePool.length)];

  const title =
    lang === 'bn'
      ? `সন্ধ্যা ৬:০০ → ${endTimeLabel} পর্যন্ত থাকুন`
      : lang === 'banglish'
      ? `6:00 PM → ${endTimeLabel} Porjonto Thako`
      : `6:00 PM → Stay Till ${endTimeLabel}`;

  const stayLabel = isForcedTone
    ? lang === 'bn'
      ? `“জ্বী স্যার, ${endTimeLabel} পর্যন্ত থাকছি।”`
      : lang === 'banglish'
      ? `“Ji Sir, ${endTimeLabel} porjonto thakchi.”`
      : `“Yes Sir, staying till ${endTimeLabel}.”`
    : lang === 'bn'
    ? `“ঠিক আছে স্যার, ${endTimeLabel} পর্যন্ত থেকে শেষ করছি।”`
    : lang === 'banglish'
    ? `“Thik ache Sir, ${endTimeLabel} porjonto theke shesh korchi.”`
    : `“Okay Sir, I’ll stay till ${endTimeLabel}.”`;

  const stayReply =
    lang === 'bn'
      ? `${endTimeLabel} পর্যন্ত আটকে গেলাম। কফি লাগবে।`
      : lang === 'banglish'
      ? `${endTimeLabel} porjonto atke gelam. Coffee lagbe.`
      : `Locked in till ${endTimeLabel}. Coffee time.`;

  const pushbackLabel = isForcedTone
    ? lang === 'bn'
      ? '“তাও সন্ধ্যা ৬:০০ টায় বেরিয়ে যাবো।”'
      : lang === 'banglish'
      ? '“Tao 6:00 PM-ei ber hoye jabo.”'
      : '“Leave at 6:00 PM anyway.”'
    : lang === 'bn'
    ? '“বাসা অনেক দূর স্যার — কাল সকাল ৯টায় প্রথমেই শেষ করে দেবো।”'
    : lang === 'banglish'
    ? '“Basha onek dur Sir — kal shokal 9 AM-ei prothome shesh kore dibo.”'
    : '“Long commute Sir — I’ll finish first thing 9 AM.”';

  const pushbackReply =
    lang === 'bn'
      ? 'ঝুঁকিপূর্ণ সিদ্ধান্ত, তবে আজকের সন্ধ্যাটা বাঁচলো।'
      : lang === 'banglish'
      ? 'Risky exit, kintu ajker shondha-ta bachlo.'
      : 'Risky exit, but your evening is saved.';

  return {
    id: `sixpm_ot_${extraHours}h_${company.id}`,
    title,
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
            label: stayLabel,
            effects: {
              bossFavor: extraHours === 1 ? 8 : 12,
              sanity: sanityCost,
            },
            replyText: stayReply,
            xpReward: xpGain,
          },
          {
            id: `ot_pushback_${extraHours}h`,
            label: pushbackLabel,
            effects: {
              bossFavor: extraHours === 1 ? -8 : -12,
              sanity: 6,
            },
            replyText: pushbackReply,
            xpReward: 5,
          },
        ],
      },
    },
  };
}
