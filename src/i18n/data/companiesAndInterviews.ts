import type { CompanyTranslation, DialogueNodeTranslation } from '../types';

function buildStandardIntroBn(
  companyName: string,
  location: string,
  department: string,
  welcomeLine: string,
  bossLine: string
): Record<string, DialogueNodeTranslation> {
  return {
    intro_1: {
      speakerName: 'নুসরাত আপা',
      speakerRole: 'এইচআর ও পিপল লিড',
      text: `${location}-এর ${companyName}-এ স্বাগতম! তুমি ${department} ডিপার্টমেন্টে জয়েন করছো। ${welcomeLine}`,
      choices: {
        c_intro_1a: {
          label: '“প্রথম দিন থেকেই ১১০% দিতে রেডি, আপা!”',
          replyText: 'একদম রেডি আছি, আপা!',
        },
        c_intro_1b: {
          label: '“টিমের সাথে পরিচিত হয়ে সেটল হতে চাই!”',
          replyText: 'ফ্লোরটা বুঝে নিলেই কাজ শুরু করবো, আপা।',
        },
      },
    },
    intro_2: {
      speakerName: 'কামরুল স্যার',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      text: bossLine,
      choices: {
        c_intro_2a: {
          label: '“বুঝেছি স্যার! সময়মতোই সব সাবমিট করবো!”',
          replyText: 'জি স্যার! সন্ধ্যা ৬টার আগেই সব সাবমিট করবো!',
        },
        c_intro_2b: {
          label: '“জি স্যার, এখনই ডেস্কে যাচ্ছি।”',
          replyText: 'শুরু করছি স্যার!',
        },
      },
    },
  };
}

function makeCompanyBn(
  name: string,
  location: string,
  department: string,
  tagline: string,
  welcomeLine: string,
  bossLine: string
): CompanyTranslation {
  return {
    name,
    location,
    department,
    tagline,
    introNodes: buildStandardIntroBn(name, location, department, welcomeLine, bossLine),
  };
}

export const STANDARD_EN_INTRO_NODES: Record<string, DialogueNodeTranslation> = {
  intro_1: {
    speakerName: 'Ms. Nusrat',
    choices: {
      c_intro_1a: {
        label: '“Ready to give 110% from Day 1, Ms. Nusrat!”',
        replyText: 'Completely ready, Ms. Nusrat!',
      },
      c_intro_1b: {
        replyText: 'Once I learn the floor, I will jump right in!',
      },
    },
  },
  intro_2: {
    choices: {
      c_intro_2a: {
        replyText: 'Yes Sir! I will submit everything before 6 PM!',
      },
      c_intro_2b: {
        replyText: 'Getting started right away, Sir!',
      },
    },
  },
};

export const COMPANY_TRANSLATIONS: {
  bn: Record<string, CompanyTranslation>;
  en: Partial<Record<string, CompanyTranslation>>;
} = {
  bn: {
    // 1. Government (5)
    co_gov_power: makeCompanyBn(
      'বিজলি ভবন পাওয়ার অথরিটি',
      'মতিঝিল',
      'গ্রিড ও লোডশেডিং অপস',
      '৩ ঘণ্টার ফাইল অ্যাপ্রুভাল, চা-ব্রেক আর "সাব-স্টেশন ট্রিপ" মেমো।',
      'এখানে প্রতিটা ফাইলে তিনটা লাল কালির সই আর পিয়ন ডিসপ্যাচ লাগে।',
      'সন্ধ্যা ৬টার আগে সাব-স্টেশন মেমো ক্লিয়ার করো—এরপর জেনারেটর বন্ধ হয়ে যায়!'
    ),
    co_gov_water: makeCompanyBn(
      'পানি সাপ্লাই ও ড্রেনেজ বোর্ড',
      'কারওয়ান বাজার',
      'বর্ষা পাম্প ও বিলিং',
      'হাঁটুপানির অভিযোগ, পাম্পের টেন্ডার আর ধীরগতির বায়োমেট্রিক লাইন।',
      'এখানে কাগজপত্র খুব সাবধানে নড়ে—হলুদ ডকেট কখনো হারাবে না।',
      '৬টার আগে পাম্প-হাউস রিপোর্ট শেষ করো, নইলে সন্ধ্যার ইনকোয়ারিতে পড়বে!'
    ),
    co_gov_tax: makeCompanyBn(
      'রাজস্ব ও স্ট্যাম্প অধিদপ্তর',
      'সেগুনবাগিচা',
      'চালান ও ফাইল অডিট',
      'ধুলোমাখা লেজার রুম, স্ট্যাম্প পেপারের লাইন আর অফুরন্ত অডিট কোয়েরি।',
      'প্রতিটা চালানের কার্বন কপি ঠিকমতো রাখবে—অডিটররা মার্জিনও চেক করে।',
      '৬টার আগে ট্যাক্স ডকেট জমা দাও যাতে ভল্ট সময়মতো লক করা যায়!'
    ),
    co_gov_landline: makeCompanyBn(
      'তার ও ল্যান্ডলাইন নিগম',
      'গুলিস্তান',
      'কপার লাইন ও ট্রাঙ্ক অপস',
      'রোটারি যুগের আমলাতন্ত্র, কেবল টেন্ডার আর বিকেল ৪টার সিঙ্গারা মিটিং।',
      'আমাদের পুরোনো এক্সচেঞ্জ চলে ধৈর্য আর রফিক মামার দুধ চায়ের ওপর।',
      '৬টার আগে লাইন-ফল্ট টিকিট ক্লিয়ার করো—ফাইল পেন্ডিং রেখো না!'
    ),
    co_gov_metro: makeCompanyBn(
      'ঢাকা ফ্লাইওভার ও রেল অথরিটি',
      'আগারগাঁও',
      'মেট্রো ও সিগন্যাল কন্ট্রোল',
      'ফিতা কাটার প্রস্তুতি, ভিআইপি সাইট ভিজিট আর ট্রাফিক ডাইভারশন চার্ট।',
      'হাই-ভিজিবিলিটি প্রজেক্ট মানে যেকোনো সময় হঠাৎ ইন্সপেকশন কল আসবে।',
      'মন্ত্রণালয়ের রিভিউয়ের আগে সন্ধ্যা ৬টার মধ্যে প্রোগ্রেস শিট শেষ করো!'
    ),

    // 2. Bank (5)
    co_twintulip_bank: makeCompanyBn(
      'টুইনটিউলিপ কমার্শিয়াল ব্যাংক',
      'মতিঝিল',
      'কর্পোরেট ক্রেডিট ও অপস',
      'ফাস্ট-বুথ লাইন, ৪০০ পাতার লোন ফাইল আর মতিঝিলের জ্যাম।',
      'ফরমাল টাই আর তিন সইয়ের ভাউচার এখানে বাধ্যতামূলক।',
      '৬টার আগে ক্রেডিট ফাইল ক্লিয়ার করো, আর ৫:৪৫-এর এমডি অডিট টুইস্টের জন্য রেডি থেকো!'
    ),
    co_goldcoin_bank: makeCompanyBn(
      'গোল্ডেনটাকা স্টেট ব্যাংক',
      'দিলকুশা',
      'ট্রেজারি ও ভাউচার ক্লিয়ারিং',
      'বিশাল লেজার খাতা, ক্যাশ-কাউন্টারের চাপ আর ৬টার রিকনসিলিয়েশন।',
      'দৈনিক ক্লিয়ারিং বেল বাজার সময় এক পয়সাও গরমিল হওয়া চলবে না।',
      '৬টার আগে ক্লিয়ারিং শিট ব্যালেন্স করো—দেরিতে ভুল করলে মানসিক শান্তি যাবে!'
    ),
    co_easternstar_bank: makeCompanyBn(
      'ইস্টার্নস্টার মার্কেন্টাইল ব্যাংক',
      'গুলশান অ্যাভিনিউ',
      'প্রায়োরিটি ব্যাংকিং ও কার্ডস',
      'ভিআইপি লাউঞ্জ ক্লায়েন্ট, ক্রেডিট কার্ড টার্গেট আর ঝকঝকে ব্লেজার।',
      'হাই-নেট-ওয়ার্থ ক্লায়েন্টরা সাথে সাথে রিপ্লাই আর নিখুঁত ব্যবহার আশা করে।',
      'আমার গুড বুকে থাকতে চাইলে ৬টার আগে কার্ড-অ্যাপ্রুভাল কিউ ক্লোজ করো!'
    ),
    co_bengalcrest_bank: makeCompanyBn(
      'বেঙ্গলক্রেস্ট ইসলামী ব্যাংক',
      'পল্টন',
      'মুদারাবা ও ট্রেড ফাইন্যান্স',
      'এলসি ডকুমেন্টেশন, ইম্পোর্ট বিল আর কড়া কমপ্লায়েন্স অডিট।',
      'প্রতিটা ট্রেড-ফাইন্যান্স এলসি শরিয়াহ ও অডিট চেক নিখুঁতভাবে পাস করতে হবে।',
      'বিদেশি ব্যাংক বন্ধ হওয়ার আগে সন্ধ্যা ৬টার মধ্যেই এলসি ড্রাফট জমা দাও!'
    ),
    co_shonar_bank: makeCompanyBn(
      'সোনারবাংলা ট্রাস্ট ব্যাংক',
      'বনানী',
      'এসএমই লোন ও রিকভারি',
      'মাসিক রিকভারি টার্গেট, ফিল্ড ভিজিট আর রাত ১১টার এক্সেল ট্র্যাকার।',
      'প্রতিদিন সকাল ৯:০৫-এ কাঁটায় কাঁটায় রিকভারি রেশিও রিভিউ হয়।',
      '৬টার আগে এসএমই বরোয়ার কল লগ করো, নইলে রিভিউয়ের জন্য বসে থাকতে হবে!'
    ),

    // 3. NBFI (5)
    co_pinkbird_paytech: makeCompanyBn(
      'পিঙ্কবার্ড পে-টেক লিমিটেড',
      'গুলশান-১',
      'প্রোডাক্ট ও ফিনটেক অপস',
      'পিঙ্ক-অ্যাপ ক্যাশ-আউট স্প্রিন্ট, ১৬°সি এসি আর রাত ১১:৩০-এর "ঈদ সার্ভার হটফিক্স"।',
      'সকাল ৯টায় শার্প বায়োমেট্রিক পাঞ্চ, আর ক্যাশ-আউট সার্ভার অ্যালার্ট কখনো ঘুমায় না।',
      'আমার ফেভার চাইলে সন্ধ্যা ৬টার আগেই ফিনটেক অপস টিকিট শেষ করো!'
    ),
    co_orangewallet_fin: makeCompanyBn(
      'অরেঞ্জওয়ালেট ডিজিটাল ফাইন্যান্স',
      'বনানী',
      'মার্চেন্ট কিউআর ও ক্যাশ-ইন অপস',
      'কিউআর অনবোর্ডিং ড্রাইভ, ক্যাশব্যাক প্রোমো আর উইকেন্ড ক্যাম্পেইন লঞ্চ।',
      'প্রতি কোয়ার্টারে মার্চেন্ট গ্রোথ টার্গেট ডাবল হয়—ফোন চার্জে রেখো।',
      '৬টার আগে মার্চেন্ট ডিসপিউট ক্লিয়ার করো যাতে সন্ধ্যার সেটেলমেন্ট স্মুথলি চলে!'
    ),
    co_dhakalease_nbfi: makeCompanyBn(
      'ঢাকালিজ অ্যান্ড ক্যাপিটাল পিএলসি',
      'কারওয়ান বাজার',
      'অটো লোন ও লিজিং',
      'শোরুম টাই-আপ, ইএমআই শিডিউল আর আগ্রাসী মাসিক ডিসবার্সমেন্ট।',
      'শোরুম বন্ধ হওয়ার আগেই প্রতিটা কার লিজ ফাইল দ্রুত ভেরিফাই করতে হয়।',
      'ডিলারদের খুশি রাখতে ৬টার আগেই লিজ ডকেট অ্যাপ্রুভ করো!'
    ),
    co_crescent_finance: makeCompanyBn(
      'ক্রিসেন্ট হাউজিং ফাইন্যান্স',
      'ধানমন্ডি',
      'হোম মর্টগেজ ও অ্যাপ্রাইজাল',
      'অ্যাপার্টমেন্ট দলিল চেক, রাজউক ম্যাপ আর অফুরন্ত লিগ্যাল ভেটিং।',
      'একটা নামজারির কাগজ কম থাকলে ডিল কয়েক সপ্তাহ আটকে থাকে।',
      '৬টার আগে প্রোপার্টি অ্যাপ্রাইজাল শেষ করো—দেরি করলে এনার্জি শেষ হয়ে যাবে!'
    ),
    co_delta_invest: makeCompanyBn(
      'ডেল্টাপ্রাইম মাইক্রো ও এসএমই ফাইন্যান্স',
      'মহাখালী',
      'ফিল্ড রিকভারি ও রিস্ক',
      'রিস্ক ড্যাশবোর্ড, পোর্টফোলিও-অ্যাট-রিস্ক কল আর শুক্রবারের স্প্রেডশিট।',
      'রিস্ক নাম্বার লাইভ ট্র্যাক হয়—সিনিয়র ডেস্কের অ্যালার্ট কখনো মিস করবে না।',
      'এমডি শিট দেখার আগেই সন্ধ্যা ৬টার মধ্যে রিস্ক সামারি সাবমিট করো!'
    ),

    // 4. Software (5 — including 1 HEAVEN culture)
    co_chayapoth_heaven: {
      name: 'ছায়াপথ সফটওয়্যার লিমিটেড',
      location: 'উত্তরা সেক্টর-১১',
      department: 'ফুল-স্ট্যাক ও ডেভঅপস',
      tagline: 'স্বর্গীয় কালচার: ফ্রি ঘরোয়া লাঞ্চ, কাঁটায় কাঁটায় ৫টায় ছুটি, দারুণ সাপোর্টিভ মেন্টর!',
      introNodes: {
        intro_1: {
          speakerName: 'নুসরাত আপা',
          speakerRole: 'পিপল হ্যাপিনেস লিড',
          text: 'উত্তরার ছায়াপথ সফটওয়্যার লিমিটেডে স্বাগতম! এখানে কোনো মাইক্রোম্যানেজমেন্ট নেই—ফ্রি ঘরোয়া লাঞ্চ, আরামদায়ক চেয়ার আর বাড়তি হেলথ রিকভারি উপভোগ করো!',
          choices: {
            c_intro_1a: {
              label: '“ঢাকার কর্পোরেটে এসব সত্যি হয়?! দারুণ!”',
              replyText: 'ফ্রি লাঞ্চ আর সাপোর্টিভ টিম? স্বপ্নের চাকরি, আপা!',
            },
            c_intro_1b: {
              label: '“শান্তিতে দারুণ সফটওয়্যার বানাতে চাই!”',
              replyText: 'ঠান্ডা মাথায় সেরা কোড শিপ করবো, আপা!',
            },
          },
        },
        intro_2: {
          speakerName: 'কামরুল স্যার',
          speakerRole: 'ইঞ্জিনিয়ারিং মেন্টর',
          text: 'সময় নাও, যেকোনো সময় প্রশ্ন করো, আর ৬টার আগেই কাজ গুছিয়ে নাও যাতে সময়মতো পরিবারের কাছে ফিরতে পারো!',
          choices: {
            c_intro_2a: {
              label: '“থ্যাংক ইউ স্যার! সেরা বস আপনি!”',
              replyText: 'আপনার মতো মেন্টর সব অফিসে থাকা উচিত, স্যার!',
            },
            c_intro_2b: {
              label: '“দারুণ একটা প্রথম দিন শুরু করি!”',
              replyText: 'শুরু করছি স্যার!',
            },
          },
        },
      },
    },
    co_codestation_42: makeCompanyBn(
      'কোডস্টেশন ৪২ লিমিটেড',
      'মহাখালী ডিওএইচএস',
      'এন্টারপ্রাইজ আউটসোর্সিং',
      'ইউএস-টাইমজোন স্ট্যান্ডআপ, জিরা টিকিট আর রাত ১০টার ক্লায়েন্ট ডেমো।',
      'আমাদের ইউএস ক্লায়েন্টরা সন্ধ্যা ৬টায় ঘুম থেকে ওঠে—স্ল্যাক নোটিফিকেশন চালু রেখো।',
      'ইউএস স্ট্যান্ডআপ শুরু হওয়ার আগে ৬টার মধ্যেই স্প্রিন্ট টিকিট ক্লিয়ার করো!'
    ),
    co_tigerbyte_labs: makeCompanyBn(
      'টাইগারবাইট এআই ও ক্লাউড',
      'গুলশান-২',
      'ব্যাকএন্ড ও মাইক্রোসার্ভিসেস',
      'ডকার বিল্ড, এডব্লিউএস বিল আর "একটু চ্যাটজিপিটি জুড়ে দাও" পিচ।',
      'ম্যানেজমেন্ট বাজওয়ার্ড ভালোবাসে—দ্রুত শিপ করো আর প্রোডাকশন গ্রিন রাখো।',
      '৬টার আগে পুল রিকোয়েস্ট ডিপ্লয় করো, নইলে সন্ধ্যার ডিবাগিংয়ে আটকে যাবে!'
    ),
    co_rickshaw_apps: makeCompanyBn(
      'রিকশাটেক মোবাইল ল্যাবস',
      'ধানমন্ডি ২৭',
      'ফ্লাটার ও ইউআই/ইউএক্স',
      'পিক্সেল-পারফেক্ট ফিগমা স্পেক, বিনব্যাগ আর হুটহাট স্কোপ ক্রিপ।',
      'ক্লায়েন্ট দিনে তিনবার বাটনের রঙ বদলায়—ফ্লেক্সিবল থাকতে হবে।',
      'পরের ক্লায়েন্ট রিভিশনের আগেই সন্ধ্যা ৬টার মধ্যে মোবাইল স্ক্রিন শেষ করো!'
    ),
    co_bazarstack_erp: makeCompanyBn(
      'বাজারস্ট্যাক ইআরপি সলিউশনস',
      'মিরপুর ডিওএইচএস',
      'গার্মেন্টস ইআরপি ও সাপোর্ট',
      'ফ্যাক্টরি ফ্লোর ডিপ্লয়মেন্ট, এসকিউএল হটফিক্স আর আর্জেন্ট সাপোর্ট কল।',
      'গার্মেন্টস ফ্যাক্টরির পেরোল আটকে গেলে সবাইকে একসাথে ঝাঁপিয়ে পড়তে হয়।',
      'নিজের মানসিক শান্তি বাঁচাতে ৬টার আগেই ইআরপি সাপোর্ট টিকিট ক্লোজ করো!'
    ),

    // 5. Vendor (5)
    co_silicon_bhaban: makeCompanyBn(
      'সিলিকনভবন আইটি হার্ডওয়্যার',
      'এলিফ্যান্ট রোড',
      'কর্পোরেট ল্যাপটপ ও টোনার সাপ্লাই',
      'টেন্ডার কোটেশন, ওয়ারেন্টি ক্লেইম আর আর্জেন্ট টোনার ডেলিভারি।',
      'কর্পোরেট ক্লায়েন্টরা ৬০ দিনের বাকিতে গতকালই ল্যাপটপ ডেলিভারি চায়।',
      '৬টার আগে হার্ডওয়্যার কোটেশন ক্লিয়ার করো যাতে ভ্যান ডিসপ্যাচ হতে পারে!'
    ),
    co_kagoz_supplies: makeCompanyBn(
      'কাগজ ও ক্লিপ অফিস মার্ট',
      'ফকিরাপুল',
      'স্টেশনারি ও টেন্ডার প্রিন্টিং',
      'এ৪ কাগজের কার্টন, স্পাইরাল বাইন্ডিংয়ের তাড়া আর সরকারি টেন্ডার বিড।',
      'প্রিন্ট ডেডলাইন কারো জন্য থামে না—একটা বানান ভুল মানে ৫০০ বুকলেট আবার ছাপা।',
      'প্রেস বন্ধ হওয়ার আগে সন্ধ্যা ৬টার মধ্যেই প্রিন্ট প্রুফ অ্যাপ্রুভ করো!'
    ),
    co_shahi_catering: makeCompanyBn(
      'শাহী দাওয়াত কর্পোরেট ক্যাটারিং',
      'বাড্ডা',
      'বোর্ডরুম কাচ্চি ও ইফতার অপস',
      'এজিএম লাঞ্চ বক্স, ভিআইপি কাচ্চি ট্রে আর ১২:৫৫-এর ডেলিভারি প্যানিক।',
      'বোর্ডরুম লাঞ্চ ৫ মিনিট দেরি হলে ক্লায়েন্ট কন্ট্রাক্ট বাতিল করে দেয়।',
      'কোনো মিস ছাড়াই ৬টার আগে আগামীকালের ক্যাটারিং অর্ডার লক করো!'
    ),
    co_fastbox_courier: makeCompanyBn(
      'ফাস্টবক্স পার্সেল ও লজিস্টিকস',
      'তেজগাঁও',
      'সেম-ডে ডকুমেন্ট ডিসপ্যাচ',
      'রাইডার ট্র্যাকিং, সিওডি রিকনসিলিয়েশন আর বর্ষার ডেলিভারি ডিলে।',
      'ব্যাংকের একটা চেক খাম হারালেই সাথে সাথে বড় এসক্যালেশন শুরু হয়।',
      'রাইডাররা ফেরার আগে সন্ধ্যা ৬টার মধ্যে ডিসপ্যাচ ম্যানিফেস্ট মিলিয়ে নাও!'
    ),
    co_rangdhanu_brand: makeCompanyBn(
      'রংধনু প্রিন্ট ও ব্র্যান্ডিং',
      'কাঁটাবন',
      'ইভেন্ট বুথ ও রোল-আপ ব্যানার',
      'রাতভর স্টল সেটআপ, ফ্লেক্স ব্যানার আর "ফন্টটা আরেকটু ফোটান"।',
      'ট্রেড-ফেয়ারের সকাল শুরু হয় ভোর ৬টায়—সব আগের রাতেই রেডি করতে হয়।',
      'রাতভর রিপ্রিন্ট এড়াতে ৬টার আগেই বুথ আর্টওয়ার্ক ফাইনাল করো!'
    ),

    // 6. Conglomerate (5 — including 1 HELL culture)
    co_freshriver_group: makeCompanyBn(
      'ফ্রেশরিভার গ্রুপ অব ইন্ডাস্ট্রিজ',
      'তেজগাঁও শিল্প এলাকা',
      'সাপ্লাই চেইন ও প্রকিউরমেন্ট',
      'সুপার-ফ্রেশ পানির বোতল, আটার চালান আর সাবেকি কর্পোরেট আদবকেতা।',
      'এখানে ডিসিপ্লিন, সঠিক "স্যার/আপা" সম্বোধন আর জিরো এরর খুব জরুরি।',
      '৬টার আগে ভেন্ডর চালান ক্লিয়ার করো যাতে ট্রাক সময়মতো তেজগাঁও ছাড়তে পারে!'
    ),
    co_villagephone_net: makeCompanyBn(
      'ভিলেজফোন নেটওয়ার্ক লিমিটেড',
      'বসুন্ধরা গ্লাস-হাউস',
      'এন্টারপ্রাইজ সেলস ও রিটেনশন',
      'নীল-ফুল সিম টার্গেট, কেপিআই ড্যাশবোর্ড আর ৯০ দিনের নোটিশ পলিসি।',
      'এন্টারপ্রাইজ সেলস কেপিআই প্রতি ঘণ্টায় ট্র্যাক হয়, আর ৯০ দিনের নোটিশ খুব কড়া।',
      'সিনিয়রদের কাজ নাও, ৬টার আগে দ্রুত শেষ করো, আর ৫:৪৫-এর কল মিস কোরো না!'
    ),
    co_yellowloom_exports: makeCompanyBn(
      'ইয়েলোলুম অ্যাপারেল ও এক্সপোর্টস',
      'উত্তরা সেক্টর-৭',
      'মার্চেন্ডাইজিং ও কমপ্লায়েন্স',
      'ইউরোপিয়ান বায়ার ডেডলাইন, ফেব্রিক সোয়াচ আর এয়ারপোর্ট রোডের জ্যাম।',
      'ইউরোপিয়ান বায়াররা নির্ভুল শিপমেন্ট শিট আর ঝকঝকে ডেস্ক আশা করে।',
      'ইউরোপ টিম নতুন রিভিশন দেওয়ার আগে ৬টার মধ্যেই বায়ার স্যাম্পল ক্লিয়ার করো!'
    ),
    co_vroomride_tech: makeCompanyBn(
      'ভ্রুমরাইড ও ফুডটেক লিমিটেড',
      'বনানী রোড-১১',
      'গ্রোথ ও ক্যাম্পেইনস',
      'লাল-হেলমেট প্রোমো ডেক, কোল্ড ব্রু আর "ব্যানারটা আরেকটু বড় করো"।',
      'আমাদের দিন চলে প্রোমো ডেক, রাইডার ক্যাম্পেইন আর রোড-১১-এর টং ব্রেকে।',
      '৬টার আগে প্রোমো ডেক ক্লিয়ার করো, নইলে ৬টার র‍্যাপ-আপ মিটিংয়ে আটকে থাকবে!'
    ),
    co_kironmala_hell: {
      name: 'কিরণমালা মেগাগ্রুপ',
      location: 'গুলশান সার্কেল-২',
      department: 'চেয়ারম্যানস স্পেশাল টাস্কফোর্স',
      tagline: 'নরক কালচার: বিনা বেতনে শনিবার ডিউটি, ১৬°সি ফ্রিজার এসি, অসহ্য মাইক্রোম্যানেজমেন্ট!',
      introNodes: {
        intro_1: {
          speakerName: 'নুসরাত আপা',
          speakerRole: 'চিফ ডিসিপ্লিন অফিসার',
          text: 'কিরণমালা মেগাগ্রুপে স্বাগতম! ছুটি এখানে কল্পকথা, শনিবারও অফিস খোলা, আর সিসিটিভি তোমার ওয়াশরুম ব্রেকও গুনবে। পারলে টিকে থাকো।',
          choices: {
            c_intro_1a: {
              label: '“ঢোঁক গিলে: সব সহ্য করে নেবো, আপা!”',
              replyText: 'চাকরি বাঁচানোর জন্য সব মেনে নেবো, আপা...',
            },
            c_intro_1b: {
              label: '“দাঁড়ান—শনিবারও কি বিনা বেতনে?!”',
              replyText: 'এখানে তো দেখি পুরা টর্চার চেম্বার!',
            },
          },
        },
        intro_2: {
          speakerName: 'কামরুল স্যার',
          speakerRole: 'টাস্কফোর্স এনফোর্সার',
          text: 'এখানে কাজের চাপ দ্বিগুণ গতিতে ফাটে! ৬টার আগে কাজ শেষ না করলে ওভারটাইমে বাড়তি শান্তি হারাবে। আমি না বলা পর্যন্ত কেউ বের হবে না!',
          choices: {
            c_intro_2a: {
              label: '“জি স্যার! ২x স্পিডে কাজ করছি, স্যার!”',
              replyText: 'বুঝেছি স্যার, এক সেকেন্ডও নষ্ট করবো না!',
            },
            c_intro_2b: {
              label: '“আল্লাহ ভরসা...”',
              replyText: 'বিসমিল্লাহ বলে বসলাম স্যার...',
            },
          },
        },
      },
    },
  },

  en: {
    co_gov_power: {
      introNodes: {
        intro_1: {
          speakerName: 'Ms. Nusrat',
          text: 'Welcome to Bijli Bhaban Power Authority, Motijheel! You are joining Grid & Load-Shedding Ops. Every file needs three red-ink signatures and an office messenger dispatch.',
        },
      },
    },
    co_gov_landline: {
      tagline: 'Rotary-era bureaucracy, cable tenders, and 4 PM samosa meetings.',
      introNodes: {
        intro_1: {
          speakerName: 'Ms. Nusrat',
          text: 'Welcome to Tar & Landline Nigam, Gulistan! You are joining Copper Line & Trunk Ops. Our legacy exchange runs on patience and Rafiq’s milk tea.',
        },
      },
    },
    co_chayapoth_heaven: {
      introNodes: {
        intro_1: {
          speakerName: 'Ms. Nusrat',
          choices: {
            c_intro_1a: {
              replyText: 'Free lunch and a supportive team? Dream job!',
            },
            c_intro_1b: {
              replyText: 'I will ship my best code with a calm mind!',
            },
          },
        },
        intro_2: {
          choices: {
            c_intro_2a: {
              replyText: 'Every office should have a mentor like you, Sir!',
            },
            c_intro_2b: {
              replyText: 'Getting started right away, Sir!',
            },
          },
        },
      },
    },
    co_freshriver_group: {
      tagline: 'Super-Fresh bottled water, flour invoices, and traditional corporate respect.',
      introNodes: {
        intro_1: {
          speakerName: 'Ms. Nusrat',
          text: 'Welcome to FreshRiver Group of Industries, Tejgaon I/A! You are joining Supply Chain & Procurement. Here we value discipline, proper formal etiquette, and zero errors.',
        },
        intro_2: {
          text: 'Clear vendor delivery notes before 6:00 PM so trucks can leave Tejgaon on time!',
        },
      },
    },
    co_vroomride_tech: {
      introNodes: {
        intro_1: {
          speakerName: 'Ms. Nusrat',
          text: 'Welcome to VroomRide & FoodTech Ltd., Banani Road-11! You are joining Growth & Campaigns. We live on promo decks, rider campaigns, and Road-11 tea breaks.',
        },
      },
    },
    co_kironmala_hell: {
      introNodes: {
        intro_1: {
          speakerName: 'Ms. Nusrat',
          choices: {
            c_intro_1a: {
              label: '“Swallow hard: I will endure everything!”',
              replyText: 'I will accept anything just to keep this job...',
            },
            c_intro_1b: {
              replyText: 'This place looks like a literal torture chamber!',
            },
          },
        },
        intro_2: {
          choices: {
            c_intro_2a: {
              replyText: 'Understood Sir, I will not waste a single second!',
            },
            c_intro_2b: {
              replyText: 'Saying a quick prayer and sitting down, Sir...',
            },
          },
        },
      },
    },
  },
};

export const INTERVIEW_NODE_TRANSLATIONS: {
  bn: Record<string, DialogueNodeTranslation>;
  en: Partial<Record<string, DialogueNodeTranslation>>;
} = {
  bn: {
    // ── Factual Interview Questions (fiq_1 .. fiq_12) ──
    fiq_1: {
      speakerName: 'সাজিদ ভাইয়া',
      speakerRole: 'সিনিয়র টিম লিড',
      text: '৫,০০০ ইনভয়েস রো, কলাম শিফট হয়ে গেছে। নিরাপদ এক্সেল ম্যাচ কোনটা?',
      choices: {
        pass_xlookup_exact: {
          label: '“XLOOKUP / INDEX-MATCH (exact) + IFNA চেক।”',
          replyText: 'এক্স্যাক্ট ম্যাচ আর ইউনিক কী থাকলে ভুল ম্যাচ হয় না।',
        },
        fail_eyeball_telbaji: {
          label: '“স্যার, আমার চোখের আন্দাজই ১০০% নিখুঁত!”',
          replyText: 'তেলবাজিতে ডুপ্লিকেট ইনভয়েস আইডি ধরা পড়ে না।',
        },
        fail_approx_vlookup: {
          label: '“VLOOKUP TRUE টেনে রাউন্ড করে দেবো।”',
          replyText: 'অ্যাপ্রক্সিমেট ম্যাচ আনসর্টেড আইডিতে ভুল রো আনে।',
        },
      },
    },
    fiq_2: {
      speakerName: 'নুসরাত আপা',
      speakerRole: 'এইচআর ম্যানেজার',
      text: '৳৪.৫ লাখের ভেন্ডর বিল পে করার আগে কী মাস্ট?',
      choices: {
        pass_nbr_compliance: {
          label: '“পিও, চালান, মূসক-৬.৩ ও এআইটি/ভিডিএস চেক।”',
          replyText: '৩-ওয়ে ম্যাচ আর মূসক-৬.৩ এনবিআর অডিট ক্লিন রাখে।',
        },
        fail_bypass_loyalty: {
          label: '“বস হোয়াটসঅ্যাপে বললেই পে, কাগজ পরে!”',
          replyText: 'মূসক-৬.৩ বাদ দিলে এনবিআর অডিটে সাথে সাথে ফেইল।',
        },
        fail_chanda_receipt: {
          label: '“হাতে লেখা বিকাশ স্ক্রিনশট চলবে না?”',
          replyText: 'এটা বৈধ ভ্যাট বা ট্যাক্স ইনভয়েস নয়।',
        },
      },
    },
    fiq_3: {
      speakerName: 'কামরুল স্যার',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      text: 'সেলস টিম ৪ সপ্তাহের কাজ ৪ দিনে কমিট করেছে। তোমার ডিসিশন?',
      choices: {
        pass_phased_mvp: {
          label: '“ফেজড এমভিপি দেব ও রিস্ক লিখিত জানাবো।”',
          replyText: 'স্বচ্ছ স্কোপিং ক্লায়েন্টের বিশ্বাস বাঁচায়।',
        },
        fail_midnight_yes: {
          label: '“জি স্যার! ৪ রাত জেগে দোয়া করবো!”',
          replyText: 'অন্ধ ওভারপ্রমিজে প্রোডাক্ট ক্র্যাশ করে।',
        },
        fail_blame_sales: {
          label: '“৪র্থ দিনে বাগ শিপ করে সেলসকে দোষ দেবো।”',
          replyText: 'রিস্ক লুকালে পুরো টিম ডুবে যায়।',
        },
      },
    },
    fiq_4: {
      speakerName: 'কামরুল স্যার',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      text: 'কিউ৩ রেভিনিউ ১২% বেশি দেখিয়ে মেইল করে ফেলেছো। এখন কী করবে?',
      choices: {
        pass_transparent_fix: {
          label: '“দ্রুত সংশোধিত শিট ও ভ্যারিয়েন্স পাঠাবো।”',
          replyText: 'দ্রুত সংশোধন বোর্ডের ভুল সিদ্ধান্ত ঠেকায়।',
        },
        fail_hide_error: {
          label: '“পরের মাসে চুপিচুপি ঠিক করবো। কেউ দেখেনি।”',
          replyText: 'ভুল সংখ্যা লিডারশিপকে বিভ্রান্ত করে।',
        },
        fail_blame_intern: {
          label: '“ইন্টার্নকে দোষ দিয়ে স্যারের প্রশংসা করবো।”',
          replyText: 'অন্যের ঘাড়ে দোষ চাপালে সততায় ফেইল।',
        },
      },
    },
    fiq_5: {
      speakerName: 'সাজিদ ভাইয়া',
      speakerRole: 'সিনিয়র টিম লিড',
      text: 'বিল ৳৫ কোটি, খরচ ৳৪.৬ কোটি, বকেয়া ৳৬০ লাখ। আসল ক্যাশ কত?',
      choices: {
        pass_cashflow_math: {
          label: '“৳২০ লাখ ক্যাশ ঘাটতি — আদায় মাত্র ৳৪.৪ কোটি।”',
          replyText: 'কাগজের লাভ আর ব্যাংকের ক্যাশ এক নয়। দারুণ!',
        },
        fail_paper_brag: {
          label: '“৳৫ কোটি রেভিনিউ! স্যার, আমরা লাল!”',
          replyText: 'বকেয়া বিলে কর্মীদের বেতন দেওয়া যায় না।',
        },
        fail_ignore_receivables: {
          label: '“৳৪০ লাখ লাভ। বকেয়া হিসাব করার দরকার নেই।”',
          replyText: 'বকেয়া সরাসরি ক্যাশফ্লো শুকিয়ে দেয়।',
        },
      },
    },
    fiq_6: {
      speakerName: 'নুসরাত আপা',
      speakerRole: 'এইচআর ম্যানেজার',
      text: '“md-urgent@company-portal.co” থেকে এখনই ৳২ লাখ ওয়্যার চাইলো।',
      choices: {
        pass_phishing_verify: {
          label: '“ভুয়া ডোমেইন ফ্ল্যাগ করে চেনা নম্বরে কল দেবো।”',
          replyText: 'আলাদা চ্যানেলে কলব্যাক ওয়্যার ফ্রড আটকায়।',
        },
        fail_wire_obedience: {
          label: '“৫ মিনিটে পাঠাচ্ছি! আনুগত্যই আগে!”',
          replyText: 'ফিশিং ডোমেইন এইমাত্র ৳২ লাখ চুরি করলো!',
        },
        fail_reply_email: {
          label: '“ওই মেইলেই রিপ্লাই দিয়ে কনফার্ম করবো।”',
          replyText: 'হ্যাকারকে রিপ্লাই দিলে কিছুই ভেরিফাই হয় না।',
        },
      },
    },
    fiq_7: {
      speakerName: 'সাজিদ ভাইয়া',
      speakerRole: 'সিনিয়র টিম লিড',
      text: '৫ জন মিলে বারবার তোমার মাস্টার এক্সেল ফর্মুলা ভেঙে ফেলছে।',
      choices: {
        pass_workbook_controls: {
          label: '“ফর্মুলা শিট লক, ইনপুট আলাদা ও ভার্সনিং করবো।”',
          replyText: 'সঠিক অ্যাক্সেস কন্ট্রোলে #REF! বাগ শেষ হয়।',
        },
        fail_final_v9: {
          label: '“হোয়াটসঅ্যাপে Final_v9_BOSS.xlsx সেভ করবো!”',
          replyText: 'এলোমেলো ফাইলে ভুল ডেটা নিশ্চিত।',
        },
        fail_blame_teammates: {
          label: '“খোলা রেখে যে ভাঙবে তার স্ক্রিনশট নেবো।”',
          replyText: 'দোষ ধরার স্ক্রিনশটে রিপোর্ট ঠিক হয় না।',
        },
      },
    },
    fiq_8: {
      speakerName: 'কামরুল স্যার',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      text: 'অ্যাডে খরচ ৳৩ লাখ: ২ লাখ লাইক, গ্রস সেল ৳২.৪ লাখ। আরওআই কী?',
      choices: {
        pass_cac_roi: {
          label: '“এখন নেট নেগেটিভ — মার্জিন ও এলটিভি দেখবো।”',
          replyText: 'ভ্যানিটি লাইকের চেয়ে ইউনিট ইকোনমিকস বড়।',
        },
        fail_vanity_likes: {
          label: '“২ লাখ লাইক! ভাইরাল জিনিয়াস, স্যার!”',
          replyText: 'লাইক দিয়ে পেরোল দেওয়া যায় না।',
        },
        fail_hide_cost: {
          label: '“শুধু ক্লিক দেখাবো, খরচটা বাদ দেবো।”',
          replyText: 'নেগেটিভ আরওআই লুকালে রিভিউতে ফেইল।',
        },
      },
    },
    fiq_9: {
      speakerName: 'নুসরাত আপা',
      speakerRole: 'এইচআর ম্যানেজার',
      text: 'প্রতিদ্বন্দ্বী কোম্পানির বন্ধু স্যালারি ও প্রাইসিং শিট অদলবদল চায়।',
      choices: {
        pass_nda_refusal: {
          label: '“সোজা না — এনডিএ-তে প্রাইসিং ও বেতন পড়ে।”',
          replyText: 'গোপনীয়তা নিয়ে কোনো আপস চলে না।',
        },
        fail_trade_gossip: {
          label: '“টংয়ে চা খেতে খেতে আনুমানিক ফিগার দেবো!”',
          replyText: 'এটা সরাসরি এনডিএ ভঙ্গ।',
        },
        fail_blur_screenshot: {
          label: '“হোয়াটসঅ্যাপ ভিউ-ওয়ান্স স্ক্রিনশট পাঠাবো।”',
          replyText: 'তাতেও বড় ডেটা লিক হয়।',
        },
      },
    },
    fiq_10: {
      speakerName: 'সাজিদ ভাইয়া',
      speakerRole: 'সিনিয়র টিম লিড',
      text: '৪৫ মিনিট বিলিং ডাউন ছিল। ইনসিডেন্ট রিপোর্টে কী মাস্ট?',
      choices: {
        pass_blameless_rca: {
          label: '“টাইমলাইন, রুট কজ, ইমপ্যাক্ট ও ফিক্স ওনার।”',
          replyText: 'দোষারোপহীন আরসিএ ভবিষ্যতের বিভ্রাট ঠেকায়।',
        },
        fail_praise_boss_outage: {
          label: '“বসের ঠান্ডা মাথার প্রশংসায় দুই প্যারা!”',
          replyText: 'তেলবাজিতে বাগ ফিক্স হয় না।',
        },
        fail_isp_excuse: {
          label: '“ফাইবার কাটার দোষ দিয়ে টিকিট ক্লোজ করবো।”',
          replyText: 'প্রমাণও নেই, সমাধানও নেই।',
        },
      },
    },
    fiq_11: {
      speakerName: 'কামরুল স্যার',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      text: 'দুপুর ২টা: ৩টায় লিগ্যাল ফাইলিং, কালকের স্লাইডের রঙ, নাকি চা?',
      choices: {
        pass_priority_impact: {
          label: '“আগে ৩টার লিগ্যাল ফাইলিং, স্লাইড পরে।”',
          replyText: 'কঠোর ডেডলাইন আর জরিমানার ঝুঁকি সবসময় আগে।',
        },
        fail_loudest_ping: {
          label: '“হোয়াটসঅ্যাপে যে সবচেয়ে বেশি পিং করবে!”',
          replyText: 'চিৎকার শুনতে গিয়ে বড় জরিমানা গুনতে হয়।',
        },
        fail_slide_colors: {
          label: '“স্যারকে খুশি করতে আগে স্লাইডের রঙ করবো।”',
          replyText: 'কালার কোডের জন্য লিগ্যাল ফাইলিং মিস!',
        },
      },
    },
    fiq_12: {
      speakerName: 'নুসরাত আপা',
      speakerRole: 'এইচআর ম্যানেজার',
      text: 'শেষ প্রশ্ন: এই রোল থেকে তোমার প্রত্যাশা কী?',
      choices: {
        pass_merit_terms: {
          label: '“পরিষ্কার কেপিআই, ন্যায্য বেতন ও সুস্থ সময়।”',
          replyText: 'স্বচ্ছতা আর ন্যায্যতাই এই প্যানেলে পাস!',
        },
        fail_free_family_telbaji: {
          label: '“বেতন শূন্য হলেও চলবে — আমরা তো পরিবার!”',
          replyText: 'এই প্যানেল তেলবাজি পছন্দ করে না।',
        },
        fail_flatter_panel: {
          label: '“আপনাদের বাতাসে নিঃশ্বাস নেওয়াই আমার বেতন!”',
          replyText: 'ফাঁকা তেলবাজি এখানে চলে না।',
        },
      },
    },

    // ── Ethical Dilemma Interview Questions (eiq_1 .. eiq_10) ──
    eiq_1: {
      speakerName: 'রফিকুল ইসলাম',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      text: 'রাতে শিপ ছাড়বে — ৮% মালে সেলাইয়ের খুঁত। কী করবে?',
      choices: {
        pass_eiq_1: {
          label: 'বায়ারকে এখনই জানিয়ে রিপ্লেসমেন্ট বা ডিসকাউন্ট দেব।',
        },
        fail_eiq_1_a: {
          label: 'খুঁতওয়ালা কার্টন মাঝখানে লুকিয়ে শিপ করবো।',
        },
        fail_eiq_1_b: {
          label: 'অভিযোগ না করলে কিউসি শিট চাপিয়ে রাখবো।',
        },
      },
    },
    eiq_2: {
      speakerName: 'তাসলিমা বেগম',
      speakerRole: 'এইচআর ম্যানেজার',
      text: 'তোমার হায়ারিং প্যানেলে কাছের বন্ধু সিভি ফুলিয়ে দিয়েছে।',
      choices: {
        pass_eiq_2: {
          label: 'কনফ্লিক্ট জানিয়ে প্যানেল ছাড়বো ও এইচআরকে বলবো।',
        },
        fail_eiq_2_a: {
          label: 'চুপ থাকবো — সবাই তো একটু সিভি সাজায়।',
        },
        fail_eiq_2_b: {
          label: 'ভেতরে নিজের লোক রাখতে বেশি মার্ক দেবো।',
        },
      },
    },
    eiq_3: {
      speakerName: 'মাহমুদুল হক',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      text: '৳৪০ লাখ টেন্ডারের বিডার বাসায় ৳১ লাখের ল্যাপটপ গিফট পাঠিয়েছে।',
      choices: {
        pass_eiq_3: {
          label: 'এইচআরের মাধ্যমে ফেরত দিয়ে কমপ্লায়েন্স লগ করবো।',
        },
        fail_eiq_3_a: {
          label: 'ভদ্রতা করে রাখবো; নিরপেক্ষ থাকার চেষ্টা করবো।',
        },
        fail_eiq_3_b: {
          label: 'লিডের সাথে ভাগ করে নিলে "টিম গিফট" হয়ে যাবে।',
        },
      },
    },
    eiq_4: {
      speakerName: 'তারিকুল হাসান',
      speakerRole: 'সিনিয়র টিম লিড',
      text: 'বাগের কারণে ৪০০ ক্লায়েন্টের ১.৫% বেশি বিল হয়েছে। টার্গেট শর্ট।',
      choices: {
        pass_eiq_4: {
          label: 'বিলিং থামিয়ে এসক্যালেট ও সবাইকে রিফান্ড দেবো।',
        },
        fail_eiq_4_a: {
          label: 'চুপিচুপি বাগ ফিক্স করে আগেরটা চেপে যাবো।',
        },
        fail_eiq_4_b: {
          label: 'শুধু সেরা ৫ ভিআইপি অ্যাকাউন্ট রিফান্ড দেবো।',
        },
      },
    },
    eiq_5: {
      speakerName: 'ফারহানা কবির',
      speakerRole: 'সিনিয়র টিম লিড',
      text: 'শুক্রবার রাত ১১টা: ৫০ হাজার কাস্টমারের এনআইডি পাবলিক লিক!',
      choices: {
        pass_eiq_5: {
          label: 'লক করে লগ সেভ করবো ও আজ রাতেই জানাবো।',
        },
        fail_eiq_5_a: {
          label: 'অ্যাক্সেস বন্ধ করে চুপিচুপি লগ মুছে দেবো।',
        },
        fail_eiq_5_b: {
          label: 'আইটি বন্ধুকে বলে রবিবার সকালে ফিক্স করবো।',
        },
      },
    },
    eiq_6: {
      speakerName: 'নুসরাত জাহান',
      speakerRole: 'এইচআর ম্যানেজার',
      text: 'ইন্সপেকশনের জন্য ম্যানেজার ব্যাকডেটেড ফায়ার-ড্রিল লগ চায়।',
      choices: {
        pass_eiq_6: {
          label: 'ভুয়া সই মানা করে এখনই লাইভ ড্রিল করবো।',
        },
        fail_eiq_6_a: {
          label: 'লাইসেন্স বাঁচাতে একবারের জন্য সই করে দেবো।',
        },
        fail_eiq_6_b: {
          label: 'জুনিয়রকে দিয়ে সই ছাড়া বানিয়ে রাখবো।',
        },
      },
    },
    eiq_7: {
      speakerName: 'নাদিয়া রহমান',
      speakerRole: 'এইচআর ম্যানেজার',
      text: 'ইন্টার্ন টপ ম্যানেজারের হ্যারাসমেন্ট জানিয়ে চুপ থাকতে বললো।',
      choices: {
        pass_eiq_7: {
          label: 'প্রমাণ রেখে অ্যান্টি-হ্যারাসমেন্ট চ্যানেলে জানাবো।',
        },
        fail_eiq_7_a: {
          label: 'চুপ থাকবো; তাকে মিউট করে রাখতে বলবো।',
        },
        fail_eiq_7_b: {
          label: 'অফ-দ্য-রেকর্ড ম্যানেজারকে সাবধান করে দেবো।',
        },
      },
    },
    eiq_8: {
      speakerName: 'কামরুল হাসান',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      text: 'সহকর্মী তোমার পিচ ডেকে প্রতিদ্বন্দ্বীর লিকড প্রাইসিং ঢুকিয়েছে।',
      choices: {
        pass_eiq_8: {
          label: 'ডিলিট করে ব্রিচ রিপোর্ট ও আসল ডেক পিচ করবো।',
        },
        fail_eiq_8_a: {
          label: 'সংখ্যা একটু বদলে "আলাদা" বানিয়ে চালাবো।',
        },
        fail_eiq_8_b: {
          label: '“ইন্ডাস্ট্রি বেঞ্চমার্ক” লিখে এড়িয়ে যাবো।',
        },
      },
    },
    eiq_9: {
      speakerName: 'সাব্বির আহমেদ',
      speakerRole: 'সিনিয়র টিম লিড',
      text: 'প্রিন্টারে ড্রাফট ছাঁটাই লিস্টে তোমার এক বন্ধুর নাম পড়ে আছে।',
      choices: {
        pass_eiq_9: {
          label: 'উল্টে সিল করে এইচআরকে ফিরিয়ে দেবো।',
        },
        fail_eiq_9_a: {
          label: 'টংয়ে চা খেতে খেতে বন্ধুকে টিপস দিয়ে দেবো।',
        },
        fail_eiq_9_b: {
          label: 'ছবি তুলে কাছের টিমকে দেখাবো।',
        },
      },
    },
    eiq_10: {
      speakerName: 'তানভীর হোসেন',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      text: 'অর্ধেক দামের ভেন্ডরের সেফটি মেয়াদোত্তীর্ণ ও খালে ডাই ফেলে।',
      choices: {
        pass_eiq_10: {
          label: 'বাদ দিয়ে কমপ্লায়েন্ট বিকল্প প্রস্তাব করবো।',
        },
        fail_eiq_10_a: {
          label: 'কথা নিয়ে ৯০ দিনের ট্রায়াল দিয়ে দেখবো।',
        },
        fail_eiq_10_b: {
          label: '৩০% মিশিয়ে অ্যাভারেজ লুকিয়ে রাখবো।',
        },
      },
    },

    // ── Classic Dhaka Corporate Interview Pool (iq_1 .. iq_10) ──
    iq_1: {
      speakerName: 'নুসরাত আপা',
      speakerRole: 'এইচআর ম্যানেজার',
      text: 'সিভি দেখলাম। এক্সপেক্টেড স্যালারি কত?',
      choices: {
        pass_growth: {
          label: '“কোম্পানি পলিসি অনুযায়ী, আপা।”',
          replyText: 'শেখাটাই মেইন ফোকাস, আপা!',
        },
        pass_hustle: {
          label: '“কম বেতন, ২৪/৭ হোয়াটসঅ্যাপে রেডি!”',
          replyText: 'জ্যামও মানি না, লেট নাইটও না!',
        },
        fail_salary: {
          label: '“৮০ হাজার ফিক্সড, কড়া ৯-টা-৫টা।”',
          replyText: '৫টার পর কল ধরবো না।',
        },
      },
    },
    iq_2: {
      speakerName: 'কামরুল স্যার',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      text: 'বৃহস্পতিবার রাত ১১:৩০-এ পিং: “আর্জেন্ট এমডি ডেক।” কী বলবে?',
      choices: {
        pass_laptop: {
          label: '“ল্যাপটপ অন, স্যার! রাত ২টায় রেডি!”',
          replyText: 'কফি বানাচ্ছি স্যার!',
        },
        pass_family: {
          label: '“আমরা তো পরিবার, স্যার। যখন খুশি!”',
          replyText: 'অফিসই সেকেন্ড হোম স্যার!',
        },
        fail_balance: {
          label: '“ওয়ার্ক-লাইফ ব্যালেন্স, স্যার। কাল দেখবো।”',
          replyText: 'রাত ১১:৩০-এ ঘুমিয়ে থাকি।',
        },
      },
    },
    iq_3: {
      speakerName: 'সাজিদ ভাইয়া',
      speakerRole: 'সিনিয়র টিম লিড',
      text: 'বিকেল ৪:৫৮-এ এক্সেল ক্র্যাশ। পেছনেই বস। কী করবে?',
      choices: {
        pass_calm: {
          label: '“রাত ৯টায় রিবিল্ড করবো। নো প্যানিক।”',
          replyText: 'ব্যাকআপ মাথাতেই আছে ভাইয়া!',
        },
        pass_blame_pc: {
          label: '“উইন্ডোজ আপডেটকে দোষ দিয়ে হাসবো।”',
          replyText: 'আইটির ল্যাপটপ স্লো, করে দিচ্ছি!',
        },
        fail_leave: {
          label: '“৫টা বাজে। বাসায় যাচ্ছি।”',
          replyText: 'শিফট শেষ তো কাজ শেষ।',
        },
      },
    },
    iq_4: {
      speakerName: 'ইন্টারভিউ প্যানেল',
      speakerRole: 'এইচআর ও ডিপার্টমেন্ট হেডস',
      text: '“গঠনমূলক বকাঝকা” কীভাবে হ্যান্ডেল করো?',
      choices: {
        pass_synergy: {
          label: '“সিনিয়রদের থেকে শিখতে পেরে কৃতজ্ঞ!”',
          replyText: 'আপনাদের গাইডেন্সেই গ্রোথ!',
        },
        pass_yelling: {
          label: '“বকা মানেই তো প্যাশনেট মেন্টরশিপ!”',
          replyText: 'বকা দিলেই তো শিখি স্যার!',
        },
        fail_own_biz: {
          label: '“২ বছর পর নিজের স্টার্টআপ দেবো।”',
          replyText: 'শুধু সিভি ভারী করতে আসছি।',
        },
      },
    },
    iq_5: {
      speakerName: 'কামরুল স্যার',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      text: 'বর্ষা + বিজয় সরণি জ্যাম। তবুও সকাল ৯টায় পাঞ্চ?',
      choices: {
        pass_boat: {
          label: '“ভোর ৬টায় বের হবো। লাগলে নৌকা নেবো।”',
          replyText: '৮:৫৫-এ পাঞ্চ কনফার্ম স্যার!',
        },
        pass_sleep_office: {
          label: '“গুলশানের আশেপাশেই ঘুমাবো, স্যার!”',
          replyText: 'অ্যাটেনডেন্সে কোনো অজুহাত নেই!',
        },
        fail_wfh: {
          label: '“বৃষ্টিতে অবশ্যই ডব্লিউএফএইচ, স্যার।”',
          replyText: 'পানিতে ভিজে আসা অসম্ভব।',
        },
      },
    },
    iq_6: {
      speakerName: 'নুসরাত আপা',
      speakerRole: 'এইচআর ম্যানেজার',
      text: 'প্রবেশন ৩ মাস — “এক্সটেন্ডেবল।” সমস্যা নেই তো?',
      choices: {
        pass_prove: {
          label: '“নিজেকে প্রমাণ করতে রাজি, আপা!”',
          replyText: 'পারফরম্যান্স দিয়েই প্রমাণ করবো!',
        },
        pass_learn: {
          label: '“কনফার্মেশনের চেয়ে শেখাটাই বড়।”',
          replyText: 'অভিজ্ঞতাই বড় কথা!',
        },
        fail_contract: {
          label: '“দেরি হলে শ্রম আইন দেখাবো।”',
          replyText: 'লিখিত পলিসি ছাড়া কাজ না।',
        },
      },
    },
    iq_7: {
      speakerName: 'সাজিদ ভাইয়া',
      speakerRole: 'সিনিয়র টিম লিড',
      text: 'সিনিয়র তোমার ডেকের ক্রেডিট চুরি করলো। কী করবে?',
      choices: {
        pass_team: {
          label: '“টিমের জয়! এমডি পছন্দ করেছেন এটাই বড়।”',
          replyText: 'ক্রেডিট তো টিমেরই!',
        },
        pass_quiet: {
          label: '“হেসে পরের ডেক আরও ভালো বানাবো।”',
          replyText: 'আমার কাজই আমার পরিচয়।',
        },
        fail_expose: {
          label: '“লাইভ এডিট হিস্ট্রি দেখিয়ে এক্সপোজ!”',
          replyText: 'ক্রেডিট চুরি ছাড়বো না!',
        },
      },
    },
    iq_8: {
      speakerName: 'কামরুল স্যার',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      text: 'মাঝে মাঝে আমার ডেসকো বিলটা পে করে দিতে পারবে?',
      choices: {
        pass_honor: {
          label: '“হেল্প করতে পারলে সৌভাগ্য, স্যার!”',
          replyText: 'স্যারের কাজ মানেই অফিসের কাজ!',
        },
        pass_rafiq: {
          label: '“রফিক মামার সাথে কোঅর্ডিনেট করবো!”',
          replyText: 'স্মুথলি সর্ট করে দেবো স্যার!',
        },
        fail_jd: {
          label: '“এটা আমার জেডিতে নেই, স্যার।”',
          replyText: 'আমি পিএ নই, কর্পোরেট হায়ার।',
        },
      },
    },
    iq_9: {
      speakerName: 'ইন্টারভিউ প্যানেল',
      speakerRole: 'এইচআর ও ডিপার্টমেন্ট হেডস',
      text: 'শুক্রবারের “অপশনাল-ম্যান্ডেটরি” ওয়ার্কশপ নিয়ে কী ভাবো?',
      choices: {
        pass_workaholic: {
          label: '“শুক্রবারের সিনার্জি + সিঙ্গারা দারুণ!”',
          replyText: 'সিঙ্গারা থাকলেই ১০০% প্রেজেন্ট!',
        },
        pass_perfectionist: {
          label: '“আমি ঘড়ি দেখে কাজ করি না।”',
          replyText: 'কাজ শেষ না করে উঠি না!',
        },
        fail_sleep: {
          label: '“শুক্রবার ঘুমাই। সোজা না।”',
          replyText: 'উইকেন্ড আমার পার্সোনাল টাইম।',
        },
      },
    },
    iq_10: {
      speakerName: 'কামরুল স্যার',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      text: 'সিনিয়রদের “স্যার” না “ভাইয়া”? আর #OpenToWork?',
      choices: {
        pass_sir: {
          label: '“সবসময় স্যার! জিরো #OpenToWork।”',
          replyText: 'লিংকডইনে আপনার পোস্টই শেয়ার দেবো!',
        },
        pass_loyal: {
          label: '“স্যার/আপা আর ১০০% লয়াল!”',
          replyText: 'কোনো জব-হান্টিং নেই স্যার!',
        },
        fail_bhaiya: {
          label: '“ভাইয়া ডাকবো, #OpenToWork অন!”',
          replyText: 'মডার্ন অফিসে স্যার দরকার কী?',
        },
      },
    },
  },

  en: {
    // ── Factual Interview Questions (clean pure-English overrides) ──
    fiq_1: {
      speakerName: 'Sajid',
      choices: {
        fail_eyeball_telbaji: {
          label: '“Sir, my eyeball check is 100% accurate!”',
        },
      },
    },
    fiq_2: {
      speakerName: 'Ms. Nusrat',
      choices: {
        pass_nbr_compliance: {
          label: '“PO, delivery note, VAT invoice & tax check.”',
          replyText: '3-way match + proper VAT invoice keeps tax audits clean.',
        },
        fail_bypass_loyalty: {
          replyText: 'Skipping the VAT invoice fails tax audits instantly.',
        },
      },
    },
    fiq_5: {
      speakerName: 'Sajid',
    },
    fiq_6: {
      speakerName: 'Ms. Nusrat',
    },
    fiq_7: {
      speakerName: 'Sajid',
    },
    fiq_9: {
      speakerName: 'Ms. Nusrat',
      choices: {
        fail_trade_gossip: {
          label: '“Swap rough numbers over street tea!”',
        },
      },
    },
    fiq_10: {
      speakerName: 'Sajid',
    },
    fiq_11: {
      text: '2 PM: 3 PM legal filing, tomorrow’s slide colors, or tea?',
    },
    fiq_12: {
      speakerName: 'Ms. Nusrat',
      choices: {
        fail_free_family_telbaji: {
          label: '“Zero pay is fine too — we’re family!”',
        },
      },
    },

    // ── Ethical Dilemma Interview Questions (clean pure-English overrides) ──
    eiq_9: {
      choices: {
        fail_eiq_9_a: {
          label: 'Tip off your friend over street tea.',
        },
      },
    },

    // ── Classic Dhaka Corporate Interview Pool (iq_1 .. iq_10) ──
    iq_1: {
      speakerName: 'Ms. Nusrat',
      text: 'Reviewed your CV. What is your expected salary?',
      choices: {
        pass_growth: {
          label: '“As per company policy.”',
          replyText: 'Learning is my main focus!',
        },
        pass_hustle: {
          replyText: 'No traffic excuses, no late-night excuses!',
        },
        fail_salary: {
          replyText: 'I will not pick up calls after 5 PM.',
        },
      },
    },
    iq_2: {
      choices: {
        pass_laptop: {
          replyText: 'Making coffee right now, Sir!',
        },
        pass_family: {
          replyText: 'The office is my second home, Sir!',
        },
        fail_balance: {
          label: '“Work-life balance, Sir. I’ll check tomorrow.”',
          replyText: 'I am asleep at 11:30 PM.',
        },
      },
    },
    iq_3: {
      speakerName: 'Sajid',
      choices: {
        pass_calm: {
          replyText: 'The backup is all in my head!',
        },
        pass_blame_pc: {
          replyText: 'The IT laptop is slow, fixing it now!',
        },
        fail_leave: {
          label: '“It’s 5 PM. Going home.”',
          replyText: 'Shift is over, so work is over.',
        },
      },
    },
    iq_4: {
      choices: {
        pass_synergy: {
          replyText: 'Your guidance drives my growth!',
        },
        pass_yelling: {
          replyText: 'Getting scolded is how I learn, Sir!',
        },
        fail_own_biz: {
          label: '“I’ll start my own startup in 2 years.”',
          replyText: 'I am just here to pad my CV.',
        },
      },
    },
    iq_5: {
      choices: {
        pass_boat: {
          replyText: '8:55 AM punch-in confirmed, Sir!',
        },
        fail_wfh: {
          replyText: 'Coming in through flooded roads is impossible.',
        },
      },
    },
    iq_6: {
      speakerName: 'Ms. Nusrat',
      choices: {
        pass_prove: {
          label: '“Happy to prove myself!”',
          replyText: 'I will prove it through performance!',
        },
        pass_learn: {
          replyText: 'Experience matters most!',
        },
        fail_contract: {
          replyText: 'I do not work without written policy.',
        },
      },
    },
    iq_7: {
      speakerName: 'Sajid',
      choices: {
        pass_team: {
          replyText: 'The credit belongs to the whole team!',
        },
        pass_quiet: {
          replyText: 'My work speaks for itself.',
        },
        fail_expose: {
          replyText: 'I will not let anyone steal my credit!',
        },
      },
    },
    iq_8: {
      choices: {
        pass_honor: {
          replyText: 'Your errand is office work, Sir!',
        },
        pass_rafiq: {
          label: '“I’ll coordinate with Rafiq!”',
          replyText: 'I will sort it out smoothly, Sir!',
        },
        fail_jd: {
          label: '“That is not in my JD, Sir.”',
          replyText: 'I am a corporate hire, not a PA.',
        },
      },
    },
    iq_9: {
      choices: {
        pass_workaholic: {
          label: '“Love Friday synergy and snacks!”',
          replyText: 'If there are snacks, I am 100% in!',
        },
        pass_perfectionist: {
          replyText: 'I do not leave until the work is done!',
        },
        fail_sleep: {
          label: '“I sleep on Fridays. Hard pass.”',
        },
      },
    },
    iq_10: {
      text: 'Seniors = “Sir” or first name? Also, #OpenToWork?',
      choices: {
        pass_sir: {
          replyText: 'I will even share your posts on LinkedIn!',
        },
        pass_loyal: {
          label: '“Formal titles & 100% loyal!”',
          replyText: 'Zero job-hunting, Sir!',
        },
        fail_bhaiya: {
          label: '“First names, #OpenToWork on!”',
          replyText: 'Who needs “Sir” in a modern office?',
        },
      },
    },
  },
};
