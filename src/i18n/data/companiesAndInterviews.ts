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

function buildStandardIntroBanglish(
  companyName: string,
  location: string,
  department: string,
  welcomeLine: string,
  bossLine: string
): Record<string, DialogueNodeTranslation> {
  return {
    intro_1: {
      speakerName: 'Nusrat Apa',
      speakerRole: 'HR & People Lead',
      text: `${location}-er ${companyName}-e welcome! Tumi ${department} department-e join korchho. ${welcomeLine}`,
      choices: {
        c_intro_1a: {
          label: '“Day 1 thekei 110% dite ready, Apa!”',
          replyText: 'Ekdom ready achhi, Apa!',
        },
        c_intro_1b: {
          label: '“Team-er sathe porichito hoye settle hobo!”',
          replyText: 'Floor-ta bujhe nilei kaaj shuru korbo, Apa.',
        },
      },
    },
    intro_2: {
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      text: bossLine,
      choices: {
        c_intro_2a: {
          label: '“Bujhsi Sir! Shob agei submit korbo!”',
          replyText: 'Ji Sir! 6 PM-er agei sob submit korbo!',
        },
        c_intro_2b: {
          label: '“Thik ache Sir, desk-e jacchi ekhoni.”',
          replyText: 'Shuru korchhi Sir!',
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

function makeCompanyBanglish(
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
    introNodes: buildStandardIntroBanglish(name, location, department, welcomeLine, bossLine),
  };
}

export const COMPANY_TRANSLATIONS: Record<'bn' | 'banglish', Record<string, CompanyTranslation>> = {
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

  banglish: {
    // 1. Government (5)
    co_gov_power: makeCompanyBanglish(
      'Bijli Bhaban Power Authority',
      'Motijheel',
      'Grid & Load-Shedding Ops',
      '3-ghontar file approval, cha-break ar "sub-station trip" memo.',
      'Ekhane protita file-e tinta red-ink sign ar peon dispatch lage.',
      '6 PM-er age substation memo clear koro—erpor generator bondho hoye jay!'
    ),
    co_gov_water: makeCompanyBanglish(
      'Pani Supply & Drainage Board',
      'Kawran Bazar',
      'Monsoon Pump & Billing',
      'Hatu-panir complaint, pump tender ar slow biometric line.',
      'Ekhane paperwork khub shabdhan-e nore—holud docket kokhono haraba na.',
      '6 PM-er age pump-house report sesh koro, noile shondhar inquiry-te porba!'
    ),
    co_gov_tax: makeCompanyBanglish(
      'Rajoshsho & Stamp Directorate',
      'Segunbagicha',
      'Challan & File Audit',
      'Dhulomakha ledger room, stamp paper-er line ar endless audit query.',
      'Protita challan-er carbon copy intact rakhba—auditor-ra margin-o check kore.',
      '6 PM-er age tax docket joma dao jate vault time-moto lock hoy!'
    ),
    co_gov_landline: makeCompanyBanglish(
      'Tar & Landline Nigam',
      'Gulistan',
      'Copper Line & Trunk Ops',
      'Rotary-juger bureaucracy, cable tender ar 4 PM-er singara meeting.',
      'Amader purano exchange chole dhoirjo ar Rafiq Mama-r doodh cha-r upor.',
      '6 PM-er age line-fault ticket clear koro—file pending rekho na!'
    ),
    co_gov_metro: makeCompanyBanglish(
      'Dhaka Flyover & Rail Authority',
      'Agargaon',
      'Metro & Signal Control',
      'Fita katar prep, VIP site walk ar traffic diversion chart.',
      'High-visibility project mane jekono shomoy hothat inspection call ashbe.',
      'Ministry review-er age 6 PM-er moddhe progress sheet wrap up koro!'
    ),

    // 2. Bank (5)
    co_twintulip_bank: makeCompanyBanglish(
      'TwinTulip Commercial Bank',
      'Motijheel',
      'Corporate Credit & Ops',
      'Fast-booth line, 400-page loan file ar Motijheel-er jam.',
      'Formal tie ar tin-sign-er voucher ekhane non-negotiable.',
      '6 PM-er age credit file clear koro, ar 5:45 PM MD audit twist-er jonno ready thako!'
    ),
    co_goldcoin_bank: makeCompanyBanglish(
      'GoldenTaka State Bank',
      'Dilkhusha',
      'Treasury & Voucher Clearing',
      'Bishal ledger khata, cash-counter pressure ar 6 PM reconciliation.',
      'Daily clearing bell bajar shomoy ek poisha-o gormil howa cholbe na.',
      '6 PM-er age clearing sheet balance koro—late error-e Sanity jabe!'
    ),
    co_easternstar_bank: makeCompanyBanglish(
      'EasternStar Mercantile Bank',
      'Gulshan Avenue',
      'Priority Banking & Cards',
      'VIP lounge client, credit-card target ar jhokjhoke blazer.',
      'High-net-worth client-ra instant reply ar spotless manner expect kore.',
      'Amar favor chaile 6 PM-er age card-approval queue close koro!'
    ),
    co_bengalcrest_bank: makeCompanyBanglish(
      'BengalCrest Islamic Bank',
      'Paltan',
      'Mudaraba & Trade Finance',
      'LC documentation, import bill ar strict compliance audit.',
      'Protita trade-finance LC Sharia ar audit check cleanly pass korte hobe.',
      'Foreign bank close howar age 6 PM-er moddhei LC draft submit koro!'
    ),
    co_shonar_bank: makeCompanyBanglish(
      'ShonarBangla Trust Bank',
      'Banani',
      'SME Loan & Recovery',
      'Monthly recovery target, field visit ar raat 11 PM Excel tracker.',
      'Protidin shokal 9:05 AM sharp recovery ratio review hoy.',
      '6 PM-er age SME borrower call log koro, noile review-er jonno boshe thakte hobe!'
    ),

    // 3. NBFI (5)
    co_pinkbird_paytech: makeCompanyBanglish(
      'PinkBird PayTech Ltd.',
      'Gulshan-1',
      'Product & FinTech Ops',
      'Pink-app cash-out sprint, 16°C AC ar 11:30 PM "Eid server hotfix".',
      'Biometric punch 9:00 AM sharp, ar cash-out server alert kokhono ghumay na.',
      'Amar favor chaile 6:00 PM-er agei FinTech ops ticket sesh koro!'
    ),
    co_orangewallet_fin: makeCompanyBanglish(
      'OrangeWallet Digital Finance',
      'Banani',
      'Merchant QR & Cash-In Ops',
      'QR onboarding drive, cashback promo ar weekend campaign launch.',
      'Proti quarter-e merchant growth target double hoy—phone charge-e rekho.',
      '6 PM-er age merchant dispute clear koro jate shondhar settlement smooth chole!'
    ),
    co_dhakalease_nbfi: makeCompanyBanglish(
      'DhakaLease & Capital PLC',
      'Kawran Bazar',
      'Auto Loan & Leasing',
      'Showroom tie-up, EMI schedule ar aggressive monthly disbursement.',
      'Showroom close howar agei protita car lease file fast verify korte hoy.',
      'Dealer-der khushi rakhte 6 PM-er agei lease docket approve koro!'
    ),
    co_crescent_finance: makeCompanyBanglish(
      'Crescent Housing Finance',
      'Dhanmondi',
      'Home Mortgage & Appraisal',
      'Apartment dolil check, RAJUK map ar endless legal vetting.',
      'Ekta namjari kagoj missing thakle deal koyek shoptaho atke thake.',
      '6 PM-er age property appraisal sesh koro—late kaaj energy drain kore!'
    ),
    co_delta_invest: makeCompanyBanglish(
      'DeltaPrime Micro & SME Finance',
      'Mohakhali',
      'Field Recovery & Risk',
      'Risk dashboard, portfolio-at-risk call ar Friday spreadsheet.',
      'Risk number live track hoy—senior desk alert kokhono miss korba na.',
      'MD sheet check korar agei 6 PM-er moddhe risk summary submit koro!'
    ),

    // 4. Software (5 — including 1 HEAVEN culture)
    co_chayapoth_heaven: {
      name: 'Chayapoth Software Ltd.',
      location: 'Uttara Sector-11',
      department: 'Full-Stack & DevOps',
      tagline: 'HEAVEN CULTURE: Free ghoroya lunch, 5 PM sharp log-off, supportive mentor!',
      introNodes: {
        intro_1: {
          speakerName: 'Nusrat Apa',
          speakerRole: 'People Happiness Lead',
          text: 'Uttara-r Chayapoth Software Ltd.-e welcome! Ekhane kono micromanagement nai—free home-style lunch, ergonomic chair ar extra daily health recovery enjoy koro!',
          choices: {
            c_intro_1a: {
              label: '“Dhaka corporate-e eta ki shotti?! Love it!”',
              replyText: 'Free lunch ar supportive team? Dream job, Apa!',
            },
            c_intro_1b: {
              label: '“Shanti-te bhalo software banate chai!”',
              replyText: 'Calm mind-e best code ship korbo, Apa!',
            },
          },
        },
        intro_2: {
          speakerName: 'Kamrul Sir',
          speakerRole: 'Engineering Mentor',
          text: 'Shomoy nao, jekono shomoy proshno koro, ar 6 PM-er agei kaaj wrap up koro jate time-moto family-r kache jete paro!',
          choices: {
            c_intro_2a: {
              label: '“Thank you Sir! Best boss ever!”',
              replyText: 'Apnar moto mentor sob office-e thaka uchit, Sir!',
            },
            c_intro_2b: {
              label: '“Darun ekta Day 1 shuru kori!”',
              replyText: 'Shuru korchhi Sir!',
            },
          },
        },
      },
    },
    co_codestation_42: makeCompanyBanglish(
      'CodeStation 42 Ltd.',
      'Mohakhali DOHS',
      'Enterprise Outsourcing',
      'US-timezone standup, Jira ticket ar raat 10 PM client demo.',
      'Amader US client-ra 6 PM-e ghum theke othe—Slack notification ready rekho.',
      'US standup shuru howar age 6 PM-er moddhei sprint ticket clear koro!'
    ),
    co_tigerbyte_labs: makeCompanyBanglish(
      'TigerByte AI & Cloud',
      'Gulshan-2',
      'Backend & Microservices',
      'Docker build, AWS bill ar "ektu ChatGPT add kore dao" pitch.',
      'Management buzzword bhalobashe—fast ship koro ar production green rakho.',
      '6 PM-er age pull request deploy koro, noile shondhar debugging-e atke jaba!'
    ),
    co_rickshaw_apps: makeCompanyBanglish(
      'RickshawTech Mobile Labs',
      'Dhanmondi 27',
      'Flutter & UI/UX',
      'Pixel-perfect Figma spec, beanbag ar hothat scope creep.',
      'Client dine tinbar button color change kore—flexible thakte hobe.',
      'Next client revision-er age 6 PM-er moddhe mobile screen sesh koro!'
    ),
    co_bazarstack_erp: makeCompanyBanglish(
      'BazarStack ERP Solutions',
      'Mirpur DOHS',
      'Garments ERP & Support',
      'Factory floor deployment, SQL hotfix ar urgent support call.',
      'Garment factory-r payroll freeze hole shobai eksathe jhapiye porte hoy.',
      'Sanity bachate 6 PM-er agei ERP support ticket close koro!'
    ),

    // 5. Vendor (5)
    co_silicon_bhaban: makeCompanyBanglish(
      'SiliconBhaban IT Hardware',
      'Elephant Road',
      'Corporate Laptop & Toner Supply',
      'Tender quotation, warranty claim ar urgent toner delivery.',
      'Corporate client-ra 60-day credit-e gotokal-ei laptop delivery chay.',
      '6 PM-er age hardware quotation clear koro jate van dispatch hote pare!'
    ),
    co_kagoz_supplies: makeCompanyBanglish(
      'Kagoz & Clip Office Mart',
      'Fakirapool',
      'Stationery & Tender Printing',
      'A4 ream carton, spiral binding rush ar govt tender bid.',
      'Print deadline wait kore na—ekta typo mane 500 booklet abar print.',
      'Press bondho howar age 6 PM-er moddhei print proof approve koro!'
    ),
    co_shahi_catering: makeCompanyBanglish(
      'Shahi Dawat Corporate Catering',
      'Badda',
      'Boardroom Kacchi & Iftar Ops',
      'AGM lunch box, VIP kacchi tray ar 12:55 PM delivery panic.',
      'Boardroom lunch 5 minute late hole client contract cancel kore dey.',
      'Kono miss charai 6 PM-er age kal-er catering order lock koro!'
    ),
    co_fastbox_courier: makeCompanyBanglish(
      'FastBox Parcel & Logistics',
      'Tejgaon',
      'Same-Day Document Dispatch',
      'Rider tracking, COD reconciliation ar monsoon delivery delay.',
      'Ekta bank cheque kham haralei sathe sathe boro escalation hoy.',
      'Rider-ra ferar age 6 PM-er moddhe dispatch manifest miliye nao!'
    ),
    co_rangdhanu_brand: makeCompanyBanglish(
      'Rangdhanu Print & Branding',
      'Katabon',
      'Event Booths & Roll-Up Banners',
      'Overnight stall setup, flex banner ar "font-ta arektu pop koro".',
      'Trade-fair shokal shuru hoy bhor 6 AM-e—shob ager ratei prep korte hoy.',
      'Overnight reprint avoid korte 6 PM-er agei booth artwork sign off koro!'
    ),

    // 6. Conglomerate (5 — including 1 HELL culture)
    co_freshriver_group: makeCompanyBanglish(
      'FreshRiver Group of Industries',
      'Tejgaon I/A',
      'Supply Chain & Procurement',
      'Super-Fresh panir botole, atta challan ar traditional corporate respect.',
      'Ekhane discipline, proper "Sir/Apa" etiquette ar zero error must.',
      '6:00 PM-er age vendor challan clear koro jate truck time-moto Tejgaon chharte pare!'
    ),
    co_villagephone_net: makeCompanyBanglish(
      'VillagePhone Network Ltd.',
      'Bashundhara Glass-House',
      'Enterprise Sales & Retention',
      'Blue-flower SIM target, KPI dashboard ar 90-day notice policy.',
      'Enterprise Sales KPI hourly track hoy ar 90-day notice policy khub strict.',
      'Senior task nao, 6 PM-er age fast sesh koro, ar 5:45 PM call miss koro na!'
    ),
    co_yellowloom_exports: makeCompanyBanglish(
      'YellowLoom Apparel & Exports',
      'Uttara Sector-7',
      'Merchandising & Compliance',
      'European buyer deadline, fabric swatch ar Airport Road jam.',
      'European buyer-ra zero-error shipment sheet ar spotless desk expect kore.',
      'Europe team revision dewar age 6 PM-er moddhei buyer sample clear koro!'
    ),
    co_vroomride_tech: makeCompanyBanglish(
      'VroomRide & FoodTech Ltd.',
      'Banani Road-11',
      'Growth & Campaigns',
      'Red-helmet promo deck, cold brew ar "banner-ta arektu boro koro".',
      'Amader din chole promo deck, rider campaign ar Road-11 tong break-e.',
      '6 PM-er age promo deck clear koro, noile 6 PM wrap-up-e atke thakba!'
    ),
    co_kironmala_hell: {
      name: 'KironMala MegaGroup',
      location: 'Gulshan Circle-2',
      department: 'Chairman’s Special Taskforce',
      tagline: 'HELL CULTURE: Unpaid Saturday duty, 16°C freezer AC, relentless micromanagement!',
      introNodes: {
        intro_1: {
          speakerName: 'Nusrat Apa',
          speakerRole: 'Chief Discipline Officer',
          text: 'KironMala MegaGroup-e welcome! Leave ekhane myth, Saturday-o working day, ar CCTV tomar washroom break-o time kore. Parle survive koro.',
          choices: {
            c_intro_1a: {
              label: '“Dhok gile: Shob shojjho korbo, Apa!”',
              replyText: 'Chakri bachanor jonno sob mene nibo, Apa...',
            },
            c_intro_1b: {
              label: '“Wait—Saturday-o ki unpaid?!”',
              replyText: 'Ekhane toh dekhi pura torture chamber!',
            },
          },
        },
        intro_2: {
          speakerName: 'Kamrul Sir',
          speakerRole: 'Taskforce Enforcer',
          text: 'Ekhane desk ARO FAST explode kore! 6 PM-er age kaaj sesh na korle overtime-e extra Sanity jabe. Ami na bola porjonto keu ber hobe na!',
          choices: {
            c_intro_2a: {
              label: '“Ji Sir! 2x speed-e kaaj korchhi, Sir!”',
              replyText: 'Bujhsi Sir, ek second-o noshto korbo na!',
            },
            c_intro_2b: {
              label: '“Allah bhorosha...”',
              replyText: 'Bismillah bole boshlam Sir...',
            },
          },
        },
      },
    },
  },
};

export const INTERVIEW_NODE_TRANSLATIONS: Record<
  'bn' | 'banglish',
  Record<string, DialogueNodeTranslation>
> = {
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

  banglish: {
    // ── Factual Interview Questions (fiq_1 .. fiq_12) ──
    fiq_1: {
      speakerName: 'Sajid Bhaiya',
      speakerRole: 'Senior Team Lead',
      text: '5,000 invoice row, column shift hoye gese. Safe Excel match konta?',
      choices: {
        pass_xlookup_exact: {
          label: '“XLOOKUP / INDEX-MATCH (exact) + IFNA check.”',
          replyText: 'Exact match ar unique key thakle silent mismatch hoy na.',
        },
        fail_eyeball_telbaji: {
          label: '“Sir, amar eye-check-i 100% accurate!”',
          replyText: 'Telbaji diye duplicate invoice ID dhora jay na.',
        },
        fail_approx_vlookup: {
          label: '“VLOOKUP TRUE tene round kore dibo.”',
          replyText: 'Approximate match unsorted ID-te bhul row ane.',
        },
      },
    },
    fiq_2: {
      speakerName: 'Nusrat Apa',
      speakerRole: 'HR Manager',
      text: '৳4.5L vendor bill pay korar age ki must?',
      choices: {
        pass_nbr_compliance: {
          label: '“PO, challan, Mushak-6.3 & AIT/VDS check.”',
          replyText: '3-way match ar Mushak-6.3 NBR audit clean rakhe.',
        },
        fail_bypass_loyalty: {
          label: '“Boss WhatsApp ping = age pay, kagoj pore!”',
          replyText: 'Mushak-6.3 skip korle NBR audit-e instant fail.',
        },
        fail_chanda_receipt: {
          label: '“Hate lekha bKash screenshot cholbe na?”',
          replyText: 'Eta valid VAT/tax invoice na.',
        },
      },
    },
    fiq_3: {
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      text: 'Sales 4 week-er kaaj 4 dine commit korse. Tomar call?',
      choices: {
        pass_phased_mvp: {
          label: '“Phased MVP dibo & risk likhito janabo.”',
          replyText: 'Transparent scoping client trust bachay.',
        },
        fail_midnight_yes: {
          label: '“Ji Sir! 4 raat jege doa korbo!”',
          replyText: 'Blind overpromise korle product crash kore.',
        },
        fail_blame_sales: {
          label: '“Day 4-e bug ship kore Sales-ke dosh dibo.”',
          replyText: 'Risk lukale puro team dubbe.',
        },
      },
    },
    fiq_4: {
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      text: 'Q3 revenue 12% beshi dekhiye mail kore felsi. Next move?',
      choices: {
        pass_transparent_fix: {
          label: '“Fast corrected version & variance pathabo.”',
          replyText: 'Fast correction board-er bhul decision thekay.',
        },
        fail_hide_error: {
          label: '“Next month chupichupi fix korbo. Keu dekheni.”',
          replyText: 'Inflated number leadership-ke mislead kore.',
        },
        fail_blame_intern: {
          label: '“Intern-ke dosh diye Sir-er praise korbo.”',
          replyText: 'Onner ghare dosh chapale integrity fail.',
        },
      },
    },
    fiq_5: {
      speakerName: 'Sajid Bhaiya',
      speakerRole: 'Senior Team Lead',
      text: 'Bill ৳5Cr, cost ৳4.6Cr, bokeya ৳60L. Asol cash koto?',
      choices: {
        pass_cashflow_math: {
          label: '“৳20L cash deficit — collect matro ৳4.4Cr.”',
          replyText: 'Paper profit ar bank-er cash ek na. Sharp!',
        },
        fail_paper_brag: {
          label: '“৳5Cr revenue! Sir, amra rich!”',
          replyText: 'Bokeya bill diye payroll dewa jay na.',
        },
        fail_ignore_receivables: {
          label: '“৳40L profit. Bokeya count hoy na.”',
          replyText: 'Receivables directly cashflow shukiye dey.',
        },
      },
    },
    fiq_6: {
      speakerName: 'Nusrat Apa',
      speakerRole: 'HR Manager',
      text: '“md-urgent@company-portal.co” ekhoni ৳2L wire chay.',
      choices: {
        pass_phishing_verify: {
          label: '“Spoof domain flag kore known number-e call.”',
          replyText: 'Alada channel-e callback wire fraud atkay.',
        },
        fail_wire_obedience: {
          label: '“5 min-e wire korchhi! Loyalty first!”',
          replyText: 'Phishing domain eimatro ৳2L churi korlo!',
        },
        fail_reply_email: {
          label: '“Oi mail-ei reply diye confirm korbo.”',
          replyText: 'Attacker-ke reply dile kichui verify hoy na.',
        },
      },
    },
    fiq_7: {
      speakerName: 'Sajid Bhaiya',
      speakerRole: 'Senior Team Lead',
      text: '5 jon mile barbar tomar master Excel formula bhenge felse.',
      choices: {
        pass_workbook_controls: {
          label: '“Formula lock, input alada & versioning.”',
          replyText: 'Clean access control #REF! bug sesh kore.',
        },
        fail_final_v9: {
          label: '“WhatsApp-e Final_v9_BOSS.xlsx save korbo!”',
          replyText: 'File sprawl mane bhul number guarantee.',
        },
        fail_blame_teammates: {
          label: '“Khola rekhe ke bhanglo screenshot nibo.”',
          replyText: 'Blame screenshot-e report thik hoy na.',
        },
      },
    },
    fiq_8: {
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      text: 'Ad-e khoroch ৳3L: 200k like, gross sale ৳2.4L. ROI ki?',
      choices: {
        pass_cac_roi: {
          label: '“Net negative ekhon — margin & LTV dekhbo.”',
          replyText: 'Vanity like-er cheye unit economics boro.',
        },
        fail_vanity_likes: {
          label: '“200k like! Viral genius, Sir!”',
          replyText: 'Like diye payroll dewa jay na.',
        },
        fail_hide_cost: {
          label: '“Shudhu click dekhabo, spend skip korbo.”',
          replyText: 'Negative ROI lukale review-te fail.',
        },
      },
    },
    fiq_9: {
      speakerName: 'Nusrat Apa',
      speakerRole: 'HR Manager',
      text: 'Rival company-r bondhu salary/pricing sheet swap korte chay.',
      choices: {
        pass_nda_refusal: {
          label: '“Soja na — NDA-te pricing & pay pore.”',
          replyText: 'Confidentiality niye kono compromise nai.',
        },
        fail_trade_gossip: {
          label: '“Tong-e cha khete khete rough figure dibo!”',
          replyText: 'Eta textbook NDA breach.',
        },
        fail_blur_screenshot: {
          label: '“WhatsApp View-Once screenshot pathabo.”',
          replyText: 'Tateo serious data leak hoy.',
        },
      },
    },
    fiq_10: {
      speakerName: 'Sajid Bhaiya',
      speakerRole: 'Senior Team Lead',
      text: '45-min billing outage holo. Incident report-e ki must?',
      choices: {
        pass_blameless_rca: {
          label: '“Timeline, root cause, impact & fix owner.”',
          replyText: 'Blameless RCA repeat outage atkay.',
        },
        fail_praise_boss_outage: {
          label: '“Boss-er thanda mathar praise-e dui para!”',
          replyText: 'Telbaji-te bug fix hoy na.',
        },
        fail_isp_excuse: {
          label: '“Fiber cut-er dosh diye ticket close.”',
          replyText: 'Zero evidence, zero fix.',
        },
      },
    },
    fiq_11: {
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      text: '2 PM: 3 PM legal filing, kal-er slide color, naki cha?',
      choices: {
        pass_priority_impact: {
          label: '“3 PM legal filing age, slide pore.”',
          replyText: 'Hard deadline ar penalty risk shobshomoy age.',
        },
        fail_loudest_ping: {
          label: '“WhatsApp-e je shobcheye beshi ping korbe!”',
          replyText: 'Noise shunte giye boro fine gunte hoy.',
        },
        fail_slide_colors: {
          label: '“Sir-ke impress korte age slide color.”',
          replyText: 'Hex code-er jonno legal filing miss!',
        },
      },
    },
    fiq_12: {
      speakerName: 'Nusrat Apa',
      speakerRole: 'HR Manager',
      text: 'Final check: ei role theke tomar expectation ki?',
      choices: {
        pass_merit_terms: {
          label: '“Clear KPI, fair pay & shustho hour.”',
          replyText: 'Clarity ar fairness ei panel-e pass!',
        },
        fail_free_family_telbaji: {
          label: '“Pay zero holeo cholbe — we’re family!”',
          replyText: 'Ei panel telbaji skip kore.',
        },
        fail_flatter_panel: {
          label: '“Apnader batash-e nishshash newai salary!”',
          replyText: 'Empty telbaji ekhane chole na.',
        },
      },
    },

    // ── Ethical Dilemma Interview Questions (eiq_1 .. eiq_10) ──
    eiq_1: {
      speakerName: 'Rafiqul Islam',
      speakerRole: 'Department Head',
      text: 'Raate ship chharbe — 8% maal-e stitching flaw. Tomar call?',
      choices: {
        pass_eiq_1: {
          label: 'Buyer-ke ekhoni janiye replacement ba discount dibo.',
        },
        fail_eiq_1_a: {
          label: 'Flawed carton majhkhane lukiye ship korbo.',
        },
        fail_eiq_1_b: {
          label: 'Complain na korle QC sheet chepe rakhbo.',
        },
      },
    },
    eiq_2: {
      speakerName: 'Taslima Begum',
      speakerRole: 'HR Manager',
      text: 'Tomar hiring panel-e close friend CV barai likhse.',
      choices: {
        pass_eiq_2: {
          label: 'Conflict disclose kore recuse & HR-ke flag korbo.',
        },
        fail_eiq_2_a: {
          label: 'Chup thakbo — shobai toh ektu CV polish kore.',
        },
        fail_eiq_2_b: {
          label: 'Inside ally rakhte high score dibo.',
        },
      },
    },
    eiq_3: {
      speakerName: 'Mahmudul Haque',
      speakerRole: 'Department Head',
      text: '৳40L tender bidder bashay ৳1L laptop hamper pathaise.',
      choices: {
        pass_eiq_3: {
          label: 'HR diye return kore compliance log korbo.',
        },
        fail_eiq_3_a: {
          label: 'Bhodrota kore rakhbo; “fair” thakar try korbo.',
        },
        fail_eiq_3_b: {
          label: 'Lead-er sathe split korle “team gift” hobe.',
        },
      },
    },
    eiq_4: {
      speakerName: 'Tariqul Hasan',
      speakerRole: 'Senior Team Lead',
      text: 'Bug-e 400 client 1.5% beshi bill dise. Target short.',
      choices: {
        pass_eiq_4: {
          label: 'Billing halt kore escalate & shobaike refund.',
        },
        fail_eiq_4_a: {
          label: 'Chupichupi patch kore ager overcharge lukabo.',
        },
        fail_eiq_4_b: {
          label: 'Shudhu top 5 VIP account refund dibo.',
        },
      },
    },
    eiq_5: {
      speakerName: 'Farhana Kabir',
      speakerRole: 'Senior Team Lead',
      text: 'Friday 11 PM: 50k customer NID public leak hoye gese!',
      choices: {
        pass_eiq_5: {
          label: 'Lock kore log save & aj raatei escalate.',
        },
        fail_eiq_5_a: {
          label: 'Access close kore chupichupi log wipe korbo.',
        },
        fail_eiq_5_b: {
          label: 'IT bondhuke bole Sunday shokale fix korbo.',
        },
      },
    },
    eiq_6: {
      speakerName: 'Nusrat Jahan',
      speakerRole: 'HR Manager',
      text: 'Inspection-er jonno manager backdated fire-drill log chay.',
      choices: {
        pass_eiq_6: {
          label: 'Fake sign mana kore ekhoni live drill korbo.',
        },
        fail_eiq_6_a: {
          label: 'License bachate ekbar sign kore dibo.',
        },
        fail_eiq_6_b: {
          label: 'Junior-ke diye unsigned baniye rakhbo.',
        },
      },
    },
    eiq_7: {
      speakerName: 'Nadia Rahman',
      speakerRole: 'HR Manager',
      text: 'Intern top manager-er harassment janiye chup thakte bollo.',
      choices: {
        pass_eiq_7: {
          label: 'Proof save kore anti-harassment-e escalate.',
        },
        fail_eiq_7_a: {
          label: 'Chup thakbo; take mute kore rakhte bolbo.',
        },
        fail_eiq_7_b: {
          label: 'Off-the-record manager-ke warn kore dibo.',
        },
      },
    },
    eiq_8: {
      speakerName: 'Kamrul Hasan',
      speakerRole: 'Department Head',
      text: 'Colleague tomar pitch deck-e rival-er leaked pricing dhukaise.',
      choices: {
        pass_eiq_8: {
          label: 'Delete kore breach report & original pitch.',
        },
        fail_eiq_8_a: {
          label: 'Number ektu tweak kore “different” banabo.',
        },
        fail_eiq_8_b: {
          label: '“Industry benchmark” likhe chalai dibo.',
        },
      },
    },
    eiq_9: {
      speakerName: 'Sabbir Ahmed',
      speakerRole: 'Senior Team Lead',
      text: 'Printer tray-te draft layoff list-e tomar bondhur naam.',
      choices: {
        pass_eiq_9: {
          label: 'Ulte seal kore HR-ke ferot dibo.',
        },
        fail_eiq_9_a: {
          label: 'Tong-e cha khete khete bondhuke tip dibo.',
        },
        fail_eiq_9_b: {
          label: 'Photo tule close team-ke dekhabo.',
        },
      },
    },
    eiq_10: {
      speakerName: 'Tanvir Hossain',
      speakerRole: 'Department Head',
      text: 'Half-price vendor-er safety expired & khale dye fele.',
      choices: {
        pass_eiq_10: {
          label: 'Reject kore compliant alternative pitch korbo.',
        },
        fail_eiq_10_a: {
          label: 'Promise niye 90-day trial diye dekhbo.',
        },
        fail_eiq_10_b: {
          label: '30% blend kore average lukai rakhbo.',
        },
      },
    },

    // ── Classic Dhaka Corporate Interview Pool (iq_1 .. iq_10) ──
    iq_1: {
      speakerName: 'Nusrat Apa',
      speakerRole: 'HR Manager',
      text: 'CV dekhlum. Expected salary koto?',
      choices: {
        pass_growth: {
          label: '“Company policy onujayi, Apa.”',
          replyText: 'Learning-i main focus, Apa!',
        },
        pass_hustle: {
          label: '“Kom pay, 24/7 WhatsApp ready!”',
          replyText: 'Traffic-o mane na, late night-o na!',
        },
        fail_salary: {
          label: '“80k flat, strict 9-to-5.”',
          replyText: '5-er pore call dhorbo na.',
        },
      },
    },
    iq_2: {
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      text: 'Thursday 11:30 PM ping: “Urgent MD deck.” Ki bolba?',
      choices: {
        pass_laptop: {
          label: '“Laptop on, Sir! Raat 2 AM-e ready!”',
          replyText: 'Coffee banaitesi Sir!',
        },
        pass_family: {
          label: '“Amra toh family, Sir. Anytime!”',
          replyText: 'Office-i second home Sir!',
        },
        fail_balance: {
          label: '“Work-life balance, Sir. Kal dekhbo.”',
          replyText: '11:30 PM-e ghumai thaki.',
        },
      },
    },
    iq_3: {
      speakerName: 'Sajid Bhaiya',
      speakerRole: 'Senior Team Lead',
      text: '4:58 PM-e Excel crash. Boss pichone. Ki korba?',
      choices: {
        pass_calm: {
          label: '“9 PM-e rebuild korbo. No panic.”',
          replyText: 'Backup brain-ei ache Bhaiya!',
        },
        pass_blame_pc: {
          label: '“Windows Update-ke dosh diye hashi.”',
          replyText: 'IT-r laptop slow, kore dichhi!',
        },
        fail_leave: {
          label: '“5 PM sesh. Bashay jacchi.”',
          replyText: 'Shift sesh toh kaaj sesh.',
        },
      },
    },
    iq_4: {
      speakerName: 'Interview Panel',
      speakerRole: 'HR & Dept Heads',
      text: '“Constructive boka” kibhabe handle koro?',
      choices: {
        pass_synergy: {
          label: '“Senior-der theke shikhte pere grateful!”',
          replyText: 'Apnader guidance-ei growth!',
        },
        pass_yelling: {
          label: '“Boka manei toh passionate mentorship!”',
          replyText: 'Boka dilei toh shikhi Sir!',
        },
        fail_own_biz: {
          label: '“2 bochor pore nijer startup dibo.”',
          replyText: 'Just CV bhari korte ashchhi.',
        },
      },
    },
    iq_5: {
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      text: 'Borsha + Bijoy Sarani jam. Tobuo 9:00 AM punch?',
      choices: {
        pass_boat: {
          label: '“6 AM-e ber hobo. Lagle nouka nibo.”',
          replyText: '8:55-e punch confirm Sir!',
        },
        pass_sleep_office: {
          label: '“Gulshan-er pashei ghumabo, Sir!”',
          replyText: 'Attendance-e kono excuse nai!',
        },
        fail_wfh: {
          label: '“Brishtite obviously WFH, Sir.”',
          replyText: 'Pani-te bhije asha impossible.',
        },
      },
    },
    iq_6: {
      speakerName: 'Nusrat Apa',
      speakerRole: 'HR Manager',
      text: 'Probation 3 mash — “extendable.” Cool?',
      choices: {
        pass_prove: {
          label: '“Nijeke prove korte raji, Apa!”',
          replyText: 'Performance diyei prove korbo!',
        },
        pass_learn: {
          label: '“Confirmation-er cheye shekhai boro.”',
          replyText: 'Experience-i boro kotha!',
        },
        fail_contract: {
          label: '“Late confirm? Labour law dekhabo.”',
          replyText: 'Written policy chara kaaj na.',
        },
      },
    },
    iq_7: {
      speakerName: 'Sajid Bhaiya',
      speakerRole: 'Senior Team Lead',
      text: 'Senior tomar deck-er credit churi korlo. Ki korba?',
      choices: {
        pass_team: {
          label: '“Team win! MD pochondo korse etai boro.”',
          replyText: 'Credit toh team-er-i!',
        },
        pass_quiet: {
          label: '“Heshe next deck aro bhalo korbo.”',
          replyText: 'Amar kaaj-i amar porichoy.',
        },
        fail_expose: {
          label: '“Edit history live dekhiye expose!”',
          replyText: 'Credit churi chharbo na!',
        },
      },
    },
    iq_8: {
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      text: 'Majhe majhe amar DESCO bill pay korte parba?',
      choices: {
        pass_honor: {
          label: '“Assist korte parle honor, Sir!”',
          replyText: 'Sir-er kaaj = office-er kaaj!',
        },
        pass_rafiq: {
          label: '“Rafiq Mama-r sathe coordinate korbo!”',
          replyText: 'Smooth-ly sort kore dibo Sir!',
        },
        fail_jd: {
          label: '“Eta amar JD-te nai, Sir.”',
          replyText: 'Ami PA na, corporate hire.',
        },
      },
    },
    iq_9: {
      speakerName: 'Interview Panel',
      speakerRole: 'HR & Dept Heads',
      text: 'Friday “Optional-Mandatory” workshop niye ki bhabo?',
      choices: {
        pass_workaholic: {
          label: '“Friday synergy + singara darun!”',
          replyText: 'Singara thaklei 100% present!',
        },
        pass_perfectionist: {
          label: '“Ami ghori dekhe kaaj kori na.”',
          replyText: 'Kaaj sesh na kore uthi na!',
        },
        fail_sleep: {
          label: '“Friday ghumai. Hard pass.”',
          replyText: 'Weekend amar personal time.',
        },
      },
    },
    iq_10: {
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      text: 'Senior = “Sir” naki “Bhaiya”? Ar #OpenToWork?',
      choices: {
        pass_sir: {
          label: '“Always Sir! Zero #OpenToWork.”',
          replyText: 'LinkedIn-e apnar post-i share dibo!',
        },
        pass_loyal: {
          label: '“Sir/Apa & 100% loyal!”',
          replyText: 'Kono job-hunting nai Sir!',
        },
        fail_bhaiya: {
          label: '“Bhaiya dakbo, #OpenToWork on!”',
          replyText: 'Modern office-e Sir dorkar ki?',
        },
      },
    },
  },
};
