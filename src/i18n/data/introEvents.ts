import type { ChoiceTranslation } from '../types';

export interface Day1IntroTranslation {
  title: string;
  speakerName?: string;
  speakerRole?: string;
  buildText: (c: {
    name: string;
    location: string;
    department: string;
    sector: string;
    cultureTier?: string;
  }) => string;
  choices: Record<string, ChoiceTranslation>;
}

export const DAY1_INTRO_TRANSLATIONS: Record<
  'bn' | 'banglish',
  Record<string, Day1IntroTranslation>
> = {
  bn: {
    d1_intro_01: {
      title: 'বায়োমেট্রিক থাম্বপ্রিন্ট স্ক্যানার রিজেকশন',
      speakerName: 'নুসরাত আপা',
      speakerRole: 'এইচআর ও পিপল লিড',
      buildText: (c) =>
        `${c.name} (${c.location})-এ স্বাগতম! ডে ১-এর প্রথম বাধা: ${c.department}-এর দরজায় আমাদের বায়োমেট্রিক মেশিন তোমার ঘর্মাক্ত বুড়ো আঙুল তিনবার রিজেক্ট করেছে। সিকিউরিটি গার্ড তাকিয়ে আছে।`,
      choices: {
        wipe_thumb: {
          label: '“টিস্যু দিয়ে আঙুল মুছে দুই হাতের তর্জনী রেজিস্টার করি, আপা!”',
          replyText: 'এইবার বিপ করছে আপা! ৮:৫৯ এএম পাঞ্চ কনফার্ম!',
        },
        joke_scanner: {
          label: '“স্ক্যানারটার একটু চা লাগবে মনে হয়, আপা!”',
          replyText: 'হাহা, রফিক মামাকে দিয়ে এখনি ক্লিন করায় নিব।',
        },
        sigh_queue: {
          label: '“৯:০১ এএম পাঞ্চ লাইনে চুপচাপ দাঁড়িয়ে শ্বাস নিই।”',
          replyText: 'শান্তিমতো লাইনে দাঁড়িয়ে রেজিস্টার করলাম।',
        },
      },
    },
    d1_intro_02: {
      title: 'স্যার বনাম ভাইয়া হায়ারার্কি গাইড',
      speakerName: 'সাজিদ ভাইয়া',
      speakerRole: 'সিনিয়র টিম লিড',
      buildText: (c) =>
        `এই যে শোনো, ${c.name}-এর ${c.department}-এ স্বাগতম! মুখ খোলার আগে জরুরি সারভাইভাল টিপস: তোমার দুই গ্রেড ওপরের সবাই "স্যার" বা "আপা"—ম্যানেজমেন্টের সামনে ভুলেও "ভাইয়া" বলবা না।`,
      choices: {
        memorize_chart: {
          label: '“বুঝেছি ভাইয়া! এখনি স্যার/আপা চার্ট মুখস্থ করছি!”',
          replyText: 'একদম ক্লিয়ার ভাইয়া—কোনো সম্বোধনের রিস্ক নিব না!',
        },
        ask_boss_pref: {
          label: '“ইমেইলে কামরুল স্যারকে ‘বস’ ডাকব নাকি ‘স্যার’?”',
          replyText: 'সবসময় "ডিয়ার স্যার", বুঝে গেছি!',
        },
      },
    },
    d1_intro_03: {
      title: '৬টি অফিশিয়াল হোয়াটসঅ্যাপ গ্রুপে অ্যাড',
      speakerName: 'সাজিদ ভাইয়া',
      speakerRole: 'সিনিয়র টিম লিড',
      buildText: (c) =>
        `পিং! তোমাকে মাত্রই ${c.name}-এর ৬টি হোয়াটসঅ্যাপ গ্রুপে অ্যাড করা হলো: "${c.department} অপস", "${c.sector} ওয়ার রুম", "মর্নিং পাঞ্চ চেক", "আর্জেন্ট-এএসএপি", "বার্থডে চাঁদা", আর "টং সিঙ্ক"।`,
      choices: {
        thumbs_up_all: {
          label: '“৬টা গ্রুপেই 👍 দাও আর ওয়ার রুম চ্যাট পিন করে রাখো!”',
          replyText: '৬টা গ্রুপেই জয়েন ও নোটেড, ভাইয়া!',
        },
        mute_tong: {
          label: '“অপস ও ওয়ার রুম পিন করে বার্থডে আর টং চুপচাপ ৮ ঘণ্টার জন্য মিউট করো।”',
          replyText: 'দরকারিগুলো পিন করে রাখলাম, শান্তি!',
        },
      },
    },
    d1_intro_04: {
      title: 'রফিক মামার প্রথম দুধ চা ডিপ্লোম্যাসি',
      speakerName: 'রফিক মামা',
      speakerRole: 'অফিস পিয়ন',
      buildText: (c) =>
        `আসসালামু আলাইকুম মামা! ${c.name}-এর ${c.department} ফ্লোরে স্বাগতম! আমি রফিক। এই অফিসের সব গোপন খবর আমার কাছেই থাকে—আজকে দুধ চা নাকি লাল চা খাবেন?`,
      choices: {
        doodh_cha: {
          label: '“এক কাপ কড়া দুধ চা, মামা! আপনার নম্বর সেভ করলাম।”',
          replyText: 'মামা, আপনি তো আমার ডে ১-এর মিত্র!',
        },
        lal_cha: {
          label: '“লেবু দিয়ে লাল চা, মামা—বসের মুড কেমন জানাবেন কিন্তু!”',
          replyText: 'ফ্রেশ লাল চা আর ফ্লোরের খবর—দুটোই লাগবে মামা!',
        },
      },
    },
    d1_intro_05: {
      title: 'আইটি-র সেলেরন ল্যাপটপ হ্যান্ডওভার',
      speakerName: 'নুসরাত আপা',
      speakerRole: 'এইচআর ও পিপল লিড',
      buildText: (c) =>
        `আইটি মাত্রই ${c.department}-এর জন্য তোমার ${c.name} ওয়ার্কস্টেশন দিয়ে গেছে: ২০১৭ সালের ৪ জিবি র‍্যামের ল্যাপটপ, তিনটা কি-ক্যাপ নেই, আর চার্জারে কালো কস্টেপ পেঁচানো।`,
      choices: {
        smile_accept: {
          label: '“ধন্যবাদ আপা! দক্ষ কর্মী কখনো হার্ডওয়্যারের দোষ দেয় না!”',
          replyText: '৪ জিবি র‍্যামেই ৪০ ট্যাব এক্সেল চালাব আপা!',
        },
        ask_it_ram: {
          label: '“অ্যাসেট ফর্মে সাইন করো আর আইটি-কে ফিসফিস করে একটা এক্সট্রা মাউস চাও।”',
          replyText: 'অ্যাসেট সাইন করে দিয়েছি, একটা স্পেয়ার মাউস ম্যানেজ হয়ে গেছে!',
        },
      },
    },
    d1_intro_06: {
      title: '১৬°সে আর্কটিক এসি ডেস্ক সিট',
      speakerName: 'কামরুল স্যার',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      buildText: (c) =>
        `${c.name}-এ তোমার নতুন ${c.department} ডেস্কটা ঠিক ১৬°সে সেন্ট্রাল এসি ভেন্টের নিচে। বাইরে ${c.location}-এ ৩৬°সে গরম, আর ভেতরে মনে হচ্ছে হিমাগার।`,
      choices: {
        embrace_ac: {
          label: '“ঠান্ডাটা দারুণ স্যার! স্প্রেডশিট বানাতে মাথা ঠান্ডা থাকে!”',
          replyText: 'একদম ইউরোপিয়ান অফিস ফিল দিচ্ছে স্যার!',
        },
        ask_blazer_rule: {
          label: '“এসি থেকে বাঁচতে চেয়ারের পেছনে একটা ফর্মাল ব্লেজার ঝুলিয়ে রাখি।”',
          replyText: 'ফর্মাল ব্লেজার থাকলে ঠান্ডাও লাগবে না, ড্রেস কোডও সেফ!',
        },
      },
    },
    d1_intro_07: {
      title: 'বাধ্যতামূলক মর্নিং হাডল সেলফ-ইন্ট্রো',
      speakerName: 'কামরুল স্যার',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      buildText: (c) =>
        `অ্যাটেনশন ${c.department}! ${c.name}-এ কাজ শুরুর আগে আমাদের নতুন জয়েনার ১৪ জন কলিগের সামনে ৩০ সেকেন্ডের "হাই-এনার্জি" ইন্ট্রো আর একটা ফান ফ্যাক্ট বলবে।`,
      choices: {
        fun_fact_excel: {
          label: '“হাই টিম! ফান ফ্যাক্ট: আমি স্বপ্নেও VLOOKUP দেখি আর ডেডলাইন ভালোবাসি!”',
          replyText: 'সবাই হাততালি দিচ্ছে—সলিড ফার্স্ট ইমপ্রেশন!',
        },
        fun_fact_cricket: {
          label: '“আপনাদের সবার কাছ থেকে শিখতে মুখিয়ে আছি—আর টংয়ে ক্রিকেট আড্ডার জন্য সবসময় রেডি!”',
          replyText: 'টিমের সবার মুখে হাসি ফুটে গেছে!',
        },
        short_polite: {
          label: '“সংক্ষেপে ভদ্রভাবে বলে মিষ্টি হেসে ১৫ সেকেন্ডে বসে পড়ো।”',
          replyText: 'শর্ট অ্যান্ড সুইট, কোনো অস্বস্তি নেই!',
        },
      },
    },
    d1_intro_08: {
      title: 'ঝাপসা আইডি ল্যানিয়ার্ড ছবি',
      speakerName: 'নুসরাত আপা',
      speakerRole: 'এইচআর ও পিপল লিড',
      buildText: (c) =>
        `এই নাও তোমার অফিশিয়াল ${c.name} আইডি কার্ড! ছবিটা ২০০৯ সালের ওয়েবক্যাম মাগশটের মতো হয়েছে, আর ${c.location} হেডঅফিসের ভেতরে সবসময় গলায় ঝুলিয়ে রাখা এইচআর-এর বাধ্যতামূলক নিয়ম।`,
      choices: {
        wear_proud: {
          label: '“গর্বের সাথে গলায় পরো—অফিশিয়াল ব্যাজ এনার্জি আনলকড, আপা!”',
          replyText: 'আইডি কার্ড গলায় ঝুলিয়ে অফিশিয়াল হয়ে গেলাম আপা!',
        },
        crop_smirk: {
          label: '“কলিগদের সাথে হেসে উড়িয়ে দাও: ‘যাক, পাসপোর্ট ছবির সাথে তো মিলেছে!’”',
          replyText: 'সবাই নিজে-নিজেদের আইডি ছবি দেখিয়ে হাসছে!',
        },
      },
    },
    d1_intro_09: {
      title: 'কিবোর্ডের নিচে রহস্যময় স্টিকি নোট',
      speakerName: 'সাজিদ ভাইয়া',
      speakerRole: 'সিনিয়র টিম লিড',
      buildText: (c) =>
        `${c.name}-এর ${c.department} ডেস্ক মোছার সময় কিবোর্ডের নিচে একটা হলুদ স্টিকি নোট পেলে: "মাস্টার শিটের কলাম Z কখনোই ছোঁবে না। কেন, কাউকে জিজ্ঞেস কোরো না।"`,
      choices: {
        heeed_warning: {
          label: '“নোটটা পকেটে রাখো আর শপথ নাও কখনো কলাম Z এডিট করবে না।”',
          replyText: 'আগের জনের ওয়ার্নিং মানতেই হবে ভাইয়া!',
        },
        ask_sajid_hint: {
          label: '“সাজিদ ভাইয়াকে ক্যাজুয়ালি দেখাও আর জিজ্ঞেস করো শিটটা কে মেইনটেইন করত।”',
          replyText: 'সাজিদ ভাইয়া ফিসফিস করে বলল: "গুড ক্যাচ, আমি পরে বুঝিয়ে বলব।"',
        },
      },
    },
    d1_intro_10: {
      title: 'অফিস ওয়াই-ফাই পাসওয়ার্ড ও ব্লকড সাইট',
      speakerName: 'সাজিদ ভাইয়া',
      speakerRole: 'সিনিয়র টিম লিড',
      buildText: (c) =>
        `${c.name}-এ স্বাগতম! আইটি মাত্রই তোমাকে ${c.department} ওয়াই-ফাই পাসওয়ার্ড দিল ("${c.sector}@2026#NoYoutube")। অফিস ল্যানে ইউটিউব, স্পটিফাই আর জব পোর্টাল ব্লক করা।`,
      choices: {
        focus_mode: {
          label: '“অফিসের স্প্রেডশিট এত রোমাঞ্চকর হলে ইউটিউবের দরকার কী!”',
          replyText: 'অফিস ওয়াই-ফাইয়ে পিওর ফোকাস মোড, ভাইয়া!',
        },
        use_mobile_data: {
          label: '“শুধু স্পটিফাইয়ের জন্য চুপচাপ মোবাইল ডেটা রেডি রাখো।”',
          replyText: 'হেডফোনে লো-ফাই বিটস + মোবাইল ডেটা = শান্তি!',
        },
      },
    },
    d1_intro_11: {
      title: 'নতুন জয়েনারের ১০:৩০ এএম সিঙাড়া ট্রিট প্রথা',
      speakerName: 'রফিক মামা',
      speakerRole: 'অফিস পিয়ন',
      buildText: (c) =>
        `মামা, ${c.name}-এর ${c.department} টিম বলছে নতুন জয়েনার আসলে নাকি ডে ১-এ সিঙাড়া-সমুচা ট্রিট দেয়! ৬ জন কলিগ ডেস্ক থেকে তাকিয়ে আছে।`,
      choices: {
        buy_singara_treat: {
          label: '“পুরো রো-কে ৳১৫০-এর গরম সিঙাড়া আর চা খাওয়াও!”',
          hint: 'ওয়ালেট -১৫০, পলিটিক্স +১০',
          replyText: 'এই নেন মামা ৳১৫০, সবাইকে গরম সিঙাড়া দেন!',
        },
        promise_first_salary: {
          label: '“হেসে প্রথম বেতনের দিন মেগা বিরিয়ানি ট্রিটের প্রমিস করো!”',
          replyText: 'প্রথম বেতনেই বড় ট্রিট হবে, প্রমিস!',
        },
        share_biscuits: {
          label: '“বদলে ব্যাগ থেকে এক প্যাকেট অলিম্পিক বিস্কুট বের করে শেয়ার করো।”',
          replyText: 'চায়ের সাথে বিস্কুট শেয়ার করলেই মুড ফ্রেশ!',
        },
      },
    },
    d1_intro_12: {
      title: 'এইচআর ইমেইল সিগনেচার ক্যালিব্রি পুলিশ',
      speakerName: 'নুসরাত আপা',
      speakerRole: 'এইচআর ও পিপল লিড',
      buildText: (c) =>
        `${c.name} থেকে কোনো ইমেইল পাঠানোর আগে তোমার ${c.department} সিগনেচার অবশ্যই Calibri 11pt নেভি ব্লু আর আমাদের ${c.sector} স্লোগান দিয়ে সেট করবে। কামরুল স্যার ফ্লোরের ওপাশ থেকেই Arial ধরে ফেলেন!`,
      choices: {
        exact_calibri: {
          label: '“হুবহু টেমপ্লেট কপি-পেস্ট করে নিজেকেই টেস্ট ইমেইল পাঠাও, আপা!”',
          replyText: 'পিক্সেল-পারফেক্ট Calibri 11pt সিগনেচার সেট করে দিয়েছি আপা!',
        },
        thank_detail: {
          label: '“ডে ১-এই ফরম্যাটিংয়ের বকা থেকে বাঁচানোর জন্য আপাকে ধন্যবাদ দাও।”',
          replyText: 'ভালো ওয়ার্নিং দিলেন আপা, বাঁচিয়ে দিলেন!',
        },
      },
    },
    d1_intro_13: {
      title: 'বসের ক্রিকেট টিম লয়্যালটি টেস্ট',
      speakerName: 'কামরুল স্যার',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      buildText: (c) =>
        `তোমাকে ${c.name}-এর প্রথম ফাইল দেওয়ার আগে ${c.department} কালচারের বড় প্রশ্ন: আজ রাতের বিপিএল ম্যাচে তুমি ঢাকা, কুমিল্লা, নাকি যে জেতে তার সাপোর্টার?`,
      choices: {
        support_boss_team: {
          label: '“আপনি যে টিম সাপোর্ট করেন আমিও তার সাপোর্টার স্যার—আপনার ক্রিকেট সেন্স সেরা!”',
          replyText: 'কামরুল স্যার চওড়া হাসলেন: "স্মার্ট ছেলে/মেয়ে!"',
        },
        diplomatic_bd: {
          label: '“বাংলাদেশের টাইগাররা ভালো খেললেই আমি প্রতিটা ছক্কায় তালি দিই, স্যার!”',
          replyText: 'সেফ আর ডিপ্লোম্যাটিক উত্তর—সবাই মাথা নাড়ল!',
        },
      },
    },
    d1_intro_14: {
      title: '৪০ স্লাইডের "আমরা একটা পরিবার" ওরিয়েন্টেশন',
      speakerName: 'নুসরাত আপা',
      speakerRole: 'এইচআর ও পিপল লিড',
      buildText: (c) =>
        `${c.name}-এর ডে ১ ডেকের ৩৮ নম্বর স্লাইড: "${c.sector}-এ ${c.department} শুধু একটা টিম নয়—আমরা একটা পরিবার!" প্রজেক্টরটা টানা ৪৫ মিনিট ধরে ভোঁ ভোঁ করছে।`,
      choices: {
        nod_take_notes: {
          label: '“আই কন্টাক্ট রেখে নোটবুকে ‘ফ্যামিলি ভ্যালুজ’ লিখে রাখো।”',
          replyText: 'এইচআর তোমার নোটবুক দেখে সন্তুষ্ট হয়ে মাথা নাড়লেন!',
        },
        sip_water_stay_zen: {
          label: '“ঠান্ডা পানিতে চুমুক দাও আর মনে মনে সন্ধ্যা ৬টায় বের হওয়ার রুট প্ল্যান করো।”',
          replyText: '৪০টা স্লাইড জুড়ে মনের শান্তি অটুট থাকল!',
        },
      },
    },
    d1_intro_15: {
      title: 'বাসার টিফিন বনাম হোটেলের বিরিয়ানি বিতর্ক',
      speakerName: 'সাজিদ ভাইয়া',
      speakerRole: 'সিনিয়র টিম লিড',
      buildText: (c) =>
        `${c.name} (${c.location})-এ ডে ১ লাঞ্চের দৃশ্য: ${c.department}-এর অর্ধেক লোক একটা ছোট মাইক্রোওয়েভে বাসার টিফিন গরম করে, আর বাকি অর্ধেক রোজ ঝাল কাচ্চি অর্ডার দেয়।`,
      choices: {
        join_tiffin_club: {
          label: '“টিম বাসার টিফিন! টাকাও বাঁচে, দুপুরের ঘুমও আসে না!”',
          replyText: 'বাসার খাবারেই এনার্জি থাকবে!',
        },
        join_biryani_crew: {
          label: '“মিলিয়ে-মিশিয়ে চলি—নেটওয়ার্কিংয়ের জন্য গ্রুপ লাঞ্চ টেবিলে বসি!”',
          replyText: 'লাঞ্চ টেবিলেই সব ডিপার্টমেন্ট পলিটিক্স শেখা যায়!',
        },
      },
    },
    d1_intro_16: {
      title: 'জ্যাম হওয়া রিকো কপিয়ার দীক্ষা',
      speakerName: 'রফিক মামা',
      speakerRole: 'অফিস পিয়ন',
      buildText: (c) =>
        `মামা! ${c.name}-এর ${c.department} প্রিন্টারটা আবার পেপার জ্যাম করেছে! প্রত্যেক নতুন জয়েনারকে গোপন "ট্রে ২ খুলে পাশে আলতো চাপড় দেওয়া" কৌশল শিখতে হয়।`,
      choices: {
        learn_ritual: {
          label: '“মামার টেকনিক দেখে মসৃণভাবে জ্যাম হওয়া এ৪ কাগজটা বের করো!”',
          replyText: 'প্রিন্টার চালু! অফিসের হার্ডওয়্যার বশে চলে এসেছে!',
        },
        help_staple: {
          label: '“প্রিন্টের স্তূপ ধরে থাকো আর মামাকে সুন্দর করে স্ট্যাপল করতে সাহায্য করো।”',
          replyText: 'রফিক মামা হেসে বললেন: "আপনি তো বড় ভদ্র ও হেল্পফুল!"',
        },
      },
    },
    d1_intro_17: {
      title: 'Final_v2_FINAL_Approved_NEW.xlsx হ্যান্ডওভার',
      speakerName: 'সাজিদ ভাইয়া',
      speakerRole: 'সিনিয়র টিম লিড',
      buildText: (c) =>
        `এই নাও ${c.name}-এর ${c.department} শেয়ার্ড ড্রাইভ। সবসময় "Report_Final_v2_FINAL_Approved_NEW.xlsx" খুলবে—ভুলেও "Report_Final_FINAL.xlsx" নয়, ওটা ২০২৩ সালের!`,
      choices: {
        bookmark_exact_file: {
          label: '“সঠিক ফাইলটা স্টার মার্ক করো আর তারিখসহ লোকাল ব্যাকআপ রাখো!”',
          replyText: 'ভুল ভার্সনের ফাঁদে আর পড়ব না ভাইয়া!',
        },
        laugh_naming: {
          label: '“হেসে বলো: ‘ক্লাসিক কর্পোরেট ভার্সনিং—আমি অনর্গল FINAL_v9 বুঝি!’”',
          replyText: 'সাজিদ ভাইয়া হেসে বললেন: "তুমি তাড়াতাড়ি পিক করে নিবা!"',
        },
      },
    },
    d1_intro_18: {
      title: 'লিফটে ড্রেস-কোড অডিট',
      speakerName: 'নুসরাত আপা',
      speakerRole: 'এইচআর ও পিপল লিড',
      buildText: (c) =>
        `${c.name}-এর ${c.location} লবির জরুরি রিমাইন্ডার: ${c.department}-এ রবি–বুধ (সোম–বৃহঃ) কড়া বিজনেস ফর্মাল। ব্লেজার ছাড়া স্নিকার্স বা হুডি দেখলেই এইচআর ভ্রু কুঁচকাবে।`,
      choices: {
        ironed_collar: {
          label: '“প্রতিটা কর্মদিবসে ইস্ত্রি করা শার্ট আর ইন-করা শৃঙ্খলা, আপা!”',
          replyText: 'ড্রেস কোড নিয়ে কোনো কমপ্লেইন পাবেন না আপা!',
        },
        casual_friday_hope: {
          label: '“বুঝেছি আপা—স্মার্ট ক্যাজুয়াল বৃহস্পতিবারের অপেক্ষায় দিন গুনছি!”',
          replyText: 'উইকেন্ডের কাছে গেলে একটু রিলিফ পাব!',
        },
      },
    },
    d1_intro_19: {
      title: '৪৮ এক্সেল ট্যাব খোলা নীরব সিনিয়র',
      speakerName: 'সাজিদ ভাইয়া',
      speakerRole: 'সিনিয়র টিম লিড',
      buildText: (c) =>
        `${c.name}-এর ${c.department} বে-র কোণায় এক সিনিয়র বসে আছেন যিনি সকাল ৮:৩০ থেকে চোখের পলক ফেলেননি আর তাঁর ৪৮টা এক্সেল ট্যাব খোলা। কীভাবে কথা শুরু করবে?`,
      choices: {
        quiet_respect: {
          label: '“সম্মানজনক মাথা নাড়ো আর প্রশ্ন থাকলে গুছিয়ে বুলেট লিস্টে নিয়ে যেও।”',
          replyText: 'স্মার্ট মুভ—বিরক্ত না করলে সিনিয়ররা দারুণ মেন্টর হয়!',
        },
        focus_own_desk: {
          label: '“নিজের কিবোর্ড চুপচাপ সেট করো আর তাঁর ফোকাসের সাথে তাল মেলাও।”',
          replyText: 'শান্ত ওয়ার্কস্পেস এনার্জি সেট হয়ে গেছে!',
        },
      },
    },
    d1_intro_20: {
      title: 'এমডি-র গ্লাস-কেবিন করিডোর আদবকেতা',
      speakerName: 'কামরুল স্যার',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      buildText: (c) =>
        `${c.name}-এর জরুরি ফ্লোর রুল: ${c.location}-এ এমডি স্যারের গ্লাস কেবিনের পাশ দিয়ে হাঁটার সময় হাতে সবসময় নোটবুক বা ফোল্ডার রাখবে—কখনো খালি হাতে রিল্যাক্স হয়ে হাঁটবে না!`,
      choices: {
        decoy_folder: {
          label: '“ডেস্কে সবসময় একটা ‘আর্জেন্ট অপারেশনস’ ফোল্ডার রেডি রাখব, স্যার!”',
          replyText: 'কেবিনের পাশ দিয়ে একদম ভবিষ্যৎ সিইও-র মতো হাঁটব, স্যার!',
        },
        nod_hustle: {
          label: '“দ্রুত হাঁটো আর ভাব দেখাও যেন Q4 কেপিআই নিয়ে গভীর চিন্তায় আছো!”',
          replyText: 'ব্যস্ত ভঙ্গি ১০০% লকড ইন স্যার!',
        },
      },
    },
    d1_intro_21: {
      title: 'ঢাকার জ্যাম এড়ানোর গোপন গলি শর্টকাট',
      speakerName: 'রফিক মামা',
      speakerRole: 'অফিস পিয়ন',
      buildText: (c) =>
        `মামা, ${c.location}-এর মেইন রোড বিকেলে একদম জ্যাম হয়ে যায়! ${c.name}-এ জয়েন করেছেন যখন, আমার কাছে রিকশার একটা গোপন গলি শর্টকাট আছে—বলব?`,
      choices: {
        take_shortcut: {
          label: '“অবশ্যই মামা! রোজ বিকেলে ঢাকার জ্যাম থেকে ৪০ মিনিট বাঁচান!”',
          replyText: 'এই শর্টকাট তো লাইফ-সেভার মামা, ধন্যবাদ!',
        },
        mark_bus_stop: {
          label: '“কাছাকাছি মেট্রো বা বাস স্টপেজটাও দেখিয়ে দেন, মামা!”',
          replyText: 'ব্যাকআপ রুট রেডি থাকলে বর্ষাকালেও টেনশন নেই!',
        },
      },
    },
    d1_intro_22: {
      title: 'ইমেইল CC ও BCC সারভাইভাল ড্রিল',
      speakerName: 'কামরুল স্যার',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      buildText: (c) =>
        `${c.name}-এ ${c.department}-এর ডে ১ কমিউনিকেশন রুল: আমাকে CC-তে না রেখে কখনোই বাইরে ${c.sector} ইমেইল পাঠাবে না—আর Reply All চাপার আগে দশবার দেখবে!`,
      choices: {
        cc_always: {
          label: '“সেন্ড চাপার আগে To, CC আর অ্যাটাচমেন্ট দুবার চেক করব, স্যার!”',
          replyText: 'আমার হাতে কোনো Reply-All বিপর্যয় হবে না, স্যার!',
        },
        save_draft_check: {
          label: '“আগে ড্রাফট করব, ৩০ সেকেন্ড থামব, তারপর প্রাপক যাচাই করব।”',
          replyText: 'সেফ আর শান্ত ওয়ার্কফ্লো, স্যার!',
        },
      },
    },
    d1_intro_23: {
      title: 'বাজওয়ার্ড প্রোবেশন কেপিআই শিট',
      speakerName: 'নুসরাত আপা',
      speakerRole: 'এইচআর ও পিপল লিড',
      buildText: (c) =>
        `তোমার ${c.name} (${c.department}) কেপিআই ফর্মে সাইন করো! মূল লক্ষ্য: "ওনারশিপ", "সিনার্জি", "প্রোঅ্যাক্টিভ অ্যাজিলিটি", আর "বিকেল ৫টার পর জিরো পেন্ডিং ফাইল"।`,
      choices: {
        sign_enthusiastic: {
          label: '“উৎসাহ নিয়ে সাইন করো: ‘সিনার্জি + ওনারশিপ আমার দ্বিতীয় নাম!’”',
          replyText: 'পুরো কর্পোরেট স্পিরিট নিয়ে সাইন করলাম, আপা!',
        },
        ask_metric: {
          label: '“সুন্দর করে সাইন করো আর ভদ্রভাবে জিজ্ঞেস করো প্রমোশনে কোন কাজ বেশি কাজে লাগে।”',
          replyText: 'ক্লিয়ার কেপিআই বুঝে নিয়ে সাইন করলাম আপা!',
        },
      },
    },
    d1_intro_24: {
      title: '"মাত্র ৫ মিনিটের" ৯০ মিনিট ওরিয়েন্টেশন বক্তৃতা',
      speakerName: 'কামরুল স্যার',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      buildText: (c) =>
        `কামরুল স্যার ${c.name}-এ ${c.sector}-এর ${c.department}-এর "মাত্র ৫ মিনিটের" ইতিহাস বোঝাতে হোয়াইটবোর্ড টেনেছেন। এখন ৬৮ মিনিট চলছে আর তিনি ১২ নম্বর বক্স আঁকলেন।`,
      choices: {
        nod_fascinated: {
          label: '“বলো ‘কী অনুপ্রেরণাদায়ক গ্রোথ জার্নি, স্যার!’ আর মন দিয়ে মাথা নাড়ো।”',
          replyText: 'স্যার মহাখুশি হয়ে অবশেষে শেষ করলেন!',
        },
        quiet_notes: {
          label: '“সুন্দর করে প্রসেস বক্স আঁকো যাতে ঘুম না আসে আর মনোযোগী মনে হয়।”',
          replyText: 'হোয়াইটবোর্ড ডায়াগ্রাম কমপ্লিট—আসল কাজের জন্য রেডি!',
        },
      },
    },
    d1_intro_25: {
      title: 'বার্থডে ও বিকাশ চাঁদা ট্র্যাকার সাইনআপ',
      speakerName: 'নুসরাত আপা',
      speakerRole: 'এইচআর ও পিপল লিড',
      buildText: (c) =>
        `${c.name}-এ স্বাগতম! ${c.department}-এর শিটে তোমার জন্মতারিখ লিখে দাও, যেন আমাদের "স্বেচ্ছামূলক বার্থডে কেক ও ফেয়ারওয়েল গিফট" রোটেশনে অ্যাড করতে পারি।`,
      choices: {
        cheerful_add: {
          label: '“হাসিমুখে তারিখ লেখো—টিম সেলিব্রেশনেই তো মন ভালো থাকে!”',
          replyText: 'তারিখ লিখে দিয়েছি আপা—কেকের দিন মিস হবে না!',
        },
        budget_aware: {
          label: '“ভদ্রভাবে তারিখ লেখো আর মনে মনে বিকাশ ওয়ালেটের বাজেট কষো।”',
          replyText: 'ওয়ালেট সেফটিও রাখব, টিমের সাথেও থাকব!',
        },
      },
    },
    d1_intro_26: {
      title: 'একদিকে হেলে পড়া অফিস চেয়ার সমঝোতা',
      speakerName: 'রফিক মামা',
      speakerRole: 'অফিস পিয়ন',
      buildText: (c) =>
        `মামা, ${c.department} ডেস্কে আপনার চেয়ারটা একটু বামে হেলে থাকে! ${c.name}-এর স্টোর রুমে একটা ভালো কুশনওয়ালা সুইভেল চেয়ার আছে—পাল্টে দিব?`,
      choices: {
        swap_chair: {
          label: '“অবশ্যই মামা! ডে ১-এই আমার কোমরটা বাঁচান প্লিজ!”',
          replyText: 'স্মুথ সুইভেল চেয়ার সেট! কোমর বেঁচে গেল মামা!',
        },
        share_credit: {
          label: '“পাল্টে নাও আর মামাকে পুরনো চেয়ারটা চুপচাপ সরিয়ে নিতে সাহায্য করো।”',
          replyText: 'রফিক মামা হাসলেন: "একদম ভদ্র মানুষ!"',
        },
      },
    },
    d1_intro_27: {
      title: 'সাবেক কর্মীর খোঁজে ডেস্ক ইন্টারকম বাজছে',
      speakerName: 'সাজিদ ভাইয়া',
      speakerRole: 'সিনিয়র টিম লিড',
      buildText: (c) =>
        `রিং-রিং! তোমার নতুন ${c.name} ডেস্কের ইন্টারকম অন্য ফ্লোর থেকে বারবার বাজছে—সবাই ${c.department}-এর আগের লোকটাকে খুঁজছে যে গত বৃহস্পতিবার রিজাইন দিয়েছে।`,
      choices: {
        polite_redirect: {
          label: '“স্মার্টলি উত্তর দাও: ‘নতুন জয়েনার বলছি—কীভাবে সাহায্য করতে পারি?’”',
          replyText: 'ডে ১ থেকেই প্রফেশনাল কলার ইমপ্রেশন লকড ইন!',
        },
        log_caller: {
          label: '“স্টিকি নোটে মেসেজ লিখে সাজিদ ভাইয়ার সাথে চেক করো।”',
          replyText: 'কোনো ফলো-আপ মিস হয়নি—সাজিদ ভাইয়া থাম্বস আপ দিলেন!',
        },
      },
    },
    d1_intro_28: {
      title: 'লোডশেডিং ও আইপিএস Ctrl+S ড্রিল',
      speakerName: 'সাজিদ ভাইয়া',
      speakerRole: 'সিনিয়র টিম লিড',
      buildText: (c) =>
        `ঝিলিক! ${c.name}-এর জেনারেটর চালু হওয়ার আগে ${c.location}-এর কারেন্ট ২ সেকেন্ডের জন্য ফ্লিকার করল। ${c.department}-এ প্রতি ৯০ সেকেন্ডে Ctrl+S চাপা মাসল মেমোরি!`,
      choices: {
        autosave_on: {
          label: '“অটোসেভ অন করো আর নার্ভাস পিয়ানোবাদকের মতো Ctrl+S চাপো!”',
          replyText: 'লোডশেডিংয়ে একটা সেলও হারাবে না!',
        },
        check_ups: {
          label: '“ব্যাটারি ব্যাকআপ চেক করো আর বিপদের জন্য মোবাইল হটস্পট রেডি রাখো।”',
          replyText: 'ব্যাকআপ রেডি—কারেন্ট গেলেও জিরো প্যানিক!',
        },
      },
    },
    d1_intro_29: {
      title: '১৪ তলার লিফটে লিডারশিপের সাথে স্মল টক',
      speakerName: 'কামরুল স্যার',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      buildText: (c) =>
        `তুমি ${c.name}-এর ${c.location} লিফটে উঠে দেখলে এমডি স্যার আর কামরুল স্যার ঠিক তোমার পাশেই ${c.department}-এ যাচ্ছেন। অস্বস্তিকর ২০ সেকেন্ডের নীরবতা!`,
      choices: {
        polite_salam: {
          label: '“আত্মবিশ্বাসের সাথে বলো ‘আসসালামু আলাইকুম স্যার, ডে ১ নিয়ে খুব এক্সাইটেড!’”',
          replyText: 'এমডি স্যার আন্তরিকভাবে মাথা নাড়লেন: "ওয়েলকাম অ্যাবোর্ড!"',
        },
        hold_door_button: {
          label: '“ভদ্রভাবে ওঁদের ফ্লোর বাটন চেপে স্মুথলি একপাশে সরে দাঁড়াও।”',
          replyText: 'নিখুঁত কর্পোরেট আদবকেতা!',
        },
      },
    },
    d1_intro_30: {
      title: 'পেরোল ব্যাংক অ্যাকাউন্ট ও ১৪ কপি পাসপোর্ট ছবি',
      speakerName: 'নুসরাত আপা',
      speakerRole: 'এইচআর ও পিপল লিড',
      buildText: (c) =>
        `${c.department}-এর জন্য ${c.name}-এর শেষ অনবোর্ডিং চেকলিস্ট: এনআইডি ফটোকপি, টিন সার্টিফিকেট, নমিনি ফর্ম, আর পেরোলের জন্য নীল ব্যাকগ্রাউন্ডের আরও ৪ কপি পাসপোর্ট ছবি!`,
      choices: {
        folder_ready: {
          label: '“আগে থেকেই সাজানো ক্লিয়ার ফাইলটা হাতে তুলে দাও—সব কপি অ্যাটাচ করা!”',
          replyText: 'নুসরাত আপা উচ্ছ্বসিত: "এত গোছানো ডে ১ হায়ার আগে দেখিনি!"',
        },
        confirm_payday: {
          label: '“ফর্ম জমা দাও আর ভদ্রভাবে স্যালারি সাইকেলের তারিখটা কনফার্ম করো।”',
          replyText: 'স্যালারি সাইকেল ক্লিয়ার, ফাইল কমপ্লিট!',
        },
      },
    },
    d1_intro_31: {
      title: 'টংয়ের দোকানে ডে ১ আনঅফিশিয়াল ব্রিফিং',
      speakerName: 'রফিক মামা',
      speakerRole: 'অফিস পিয়ন',
      buildText: (c) =>
        `নিচের টংয়ে এসে ${c.name}-এর আসল গল্প শুনলে: ${c.department}-এ কে বসের প্রিয়, কোন সিনিয়র ক্রেডিট চুরি করে, আর কখন কামরুল স্যার ফ্লোরে রাউন্ড দেন!`,
      choices: {
        listen_memorize: {
          label: '“চুপচাপ শোনো, বিজ্ঞের মতো মাথা নাড়ো, আর অফিসের চায়ের প্রশংসা করো!”',
          replyText: 'টংয়ে চুপ করে শোনাই সেরা স্ট্র্যাটেজি!',
        },
        head_up_early: {
          label: '“সবাইকে ধন্যবাদ দিয়ে ৩ মিনিট আগেই ওপরে ডেস্কে উঠে যাও।”',
          replyText: 'ইন্টেল নিলাম, এখন শার্প ডেস্কে বসলাম!',
        },
      },
    },
    d1_intro_32: {
      title: 'সন্ধ্যা ৬টার ডেডলাইন ও অফিস কালচার ব্রিফিং',
      speakerName: 'কামরুল স্যার',
      speakerRole: 'ডিপার্টমেন্ট হেড',
      buildText: (c) => {
        const tierNote =
          c.cultureTier === 'heaven'
            ? 'এখানে সবাই আসলেই একে অপরকে সাপোর্ট করে—হেলথ রিজেন ভালো আর ডেডলাইন সহনীয়, তবে বিকেল ৫টার ডিসিপ্লিন এখনো গুরুত্বপূর্ণ!'
            : c.cultureTier === 'hell'
            ? 'এটা একটা প্রেশার-কুকার হেল টাওয়ার: ডেস্ক অ্যালার্ট খুব দ্রুত বাড়ে আর রাতের ওভারটাইমে এক্সট্রা স্যানিটি কমে!'
            : 'সিনিয়রদের ডেস্কে হলুদ (!) আর লাল (!!) অ্যালার্টে চোখ রাখবে—বস ফেভারের জন্য সন্ধ্যা ৬:০০টার আগে সাবমিট কোরো!';
        return `${c.name} (${c.sector})-এ ${c.department}-এর ফাইনাল ব্রিফিং: ${tierNote} প্রথম শিফটে ক্লক-ইন করতে রেডি?`;
      },
      choices: {
        early_submissions: {
          label: '“রেডি স্যার! আর্লি সাবমিশন আর জিরো টাস্ক বম্ব!”',
          replyText: 'সন্ধ্যা ৬:০০টার আগেই সব সাবমিট করব স্যার!',
        },
        pace_sanity: {
          label: '“লকড ইন স্যার! হেলথ আর পলিটিক্সও ব্যালেন্স রাখব!”',
          replyText: 'গেম প্ল্যান রেডি—চলো টিকে থাকি আর ওপরে উঠি!',
        },
      },
    },
  },
  banglish: {
    d1_intro_01: {
      title: 'Biometric Thumbprint Scanner Rejection',
      speakerName: 'Nusrat Apa',
      speakerRole: 'HR & People Lead',
      buildText: (c) =>
        `${c.name} (${c.location})-e welcome! Day 1-er prothom pera: ${c.department}-er dorjay amader biometric machine tomar ghamano angul tinbar reject korse. Security guard takaye ache.`,
      choices: {
        wipe_thumb: {
          label: '“Tissue diye angul muchhe duita index finger register kori, Apa!”',
          replyText: 'Eibar beep korse Apa! 8:59 AM punch confirmed!',
        },
        joke_scanner: {
          label: '“Scanner-er ektu cha lagbe mone hoy, Apa!”',
          replyText: 'Haha, Rafiq Mama-ke diye ekhoni clean korai nibo.',
        },
        sigh_queue: {
          label: '“9:01 AM punch line-e chupchap darai shash ni.”',
          replyText: 'Shanti moto line-e darai register korlam.',
        },
      },
    },
    d1_intro_02: {
      title: 'Sir vs Bhaiya Hierarchy Guide',
      speakerName: 'Sajid Bhaiya',
      speakerRole: 'Senior Team Lead',
      buildText: (c) =>
        `Ei shono, ${c.name}-er ${c.department}-e welcome! Mukh kholar age quick survival tip: tomar dui grade upor-er sobai "Sir" ba "Apa"—management-er shamne bhuleo "Bhaiya" bolba na.`,
      choices: {
        memorize_chart: {
          label: '“Noted Bhaiya! Ekhoni Sir/Apa chart mukhosto kortesi!”',
          replyText: 'Ekdom clear Bhaiya—kono shombodhoner risk nibo na!',
        },
        ask_boss_pref: {
          label: '“Email-e Kamrul Sir-ke ‘Boss’ dakbo naki ‘Sir’?”',
          replyText: 'Always "Dear Sir", bujhe gesi!',
        },
      },
    },
    d1_intro_03: {
      title: '6-ta Official WhatsApp Group-e Add',
      speakerName: 'Sajid Bhaiya',
      speakerRole: 'Senior Team Lead',
      buildText: (c) =>
        `Ping! Tomake matro ${c.name}-er 6-ta WhatsApp group-e add kora hoilo: "${c.department} Ops", "${c.sector} War Room", "Morning Punch Check", "Urgent-ASAP", "Birthday Chanda", ar "Tong Sync".`,
      choices: {
        thumbs_up_all: {
          label: '“6-ta group-ei 👍 diye War Room chat pin kore rakho!”',
          replyText: 'Joined & noted in all 6 groups, Bhaiya!',
        },
        mute_tong: {
          label: '“Ops ar War Room pin kore Birthday ar Tong 8 ghontar jonno mute koro.”',
          replyText: 'Important gulo pin kore rakhlam, shanti!',
        },
      },
    },
    d1_intro_04: {
      title: 'Rafiq Mama-r Prothom Doodh Cha Diplomacy',
      speakerName: 'Rafiq Mama',
      speakerRole: 'Office Peon',
      buildText: (c) =>
        `Assalamu Alaikum mama! ${c.name}-er ${c.department} floor-e welcome! Ami Rafiq. Ei office-er sob secret intel amar kachhei thake—ajke doodh cha naki lal cha khaben?`,
      choices: {
        doodh_cha: {
          label: '“Ek cup kadak doodh cha, Mama! Apnar number save korlam.”',
          replyText: 'Mama, apni toh amar Day 1 ally!',
        },
        lal_cha: {
          label: '“Lebu diye lal cha, Mama—boss-er mood kemon janaben kintu!”',
          replyText: 'Fresh lal cha ar floor-er khobor duitai lagbe Mama!',
        },
      },
    },
    d1_intro_05: {
      title: 'IT-r Celeron Laptop Handover',
      speakerName: 'Nusrat Apa',
      speakerRole: 'HR & People Lead',
      buildText: (c) =>
        `IT matro ${c.department}-er jonno tomar ${c.name} workstation diye gese: 2017 saler 4GB RAM laptop, tinta keycap nai, ar charger-e kalo scotch tape pechano.`,
      choices: {
        smile_accept: {
          label: '“Thank you Apa! Asol craftsman hardware-er dosh dey na!”',
          replyText: '4GB RAM-ei 40-tab Excel chalabo Apa!',
        },
        ask_it_ram: {
          label: '“Asset form sign kore IT-ke aste kore ekta extra mouse chao.”',
          replyText: 'Asset sign kore disi, ekta spare mouse arrange hoye gese!',
        },
      },
    },
    d1_intro_06: {
      title: '16°C Arctic AC Desk Seat',
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      buildText: (c) =>
        `${c.name}-e tomar notun ${c.department} desk thik 16°C central AC vent-er niche. Baire ${c.location}-e 36°C gorom; bhetore mone hoy cold storage.`,
      choices: {
        embrace_ac: {
          label: '“Thanda-ta darun Sir! Matha thanda rekhe Excel kora jay!”',
          replyText: 'Ekdom European office feel dichhe Sir!',
        },
        ask_blazer_rule: {
          label: '“AC theke bachte chair-er pechone ekta formal blazer rekhe di.”',
          replyText: 'Formal blazer thakle thanda-o lagbe na, dress code-o safe!',
        },
      },
    },
    d1_intro_07: {
      title: 'Mandatory Morning Huddle Self-Intro',
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      buildText: (c) =>
        `Attention ${c.department}! ${c.name}-e kaaj shurur age amader notun joiner 14 jon colleague-er shamne 30 second-er "high-energy" intro ar ekta fun fact bolbe.`,
      choices: {
        fun_fact_excel: {
          label: '“Hi team! Fun fact: Ami shopneo VLOOKUP dekhi ar deadline bhalobashi!”',
          replyText: 'Sobai clap dichhe—solid first impression!',
        },
        fun_fact_cricket: {
          label: '“Sobai theke shikte chai—ar tong-e cricket addar jonno always ready!”',
          replyText: 'Team-er mukhe hashi fute gese!',
        },
        short_polite: {
          label: '“Crisp kore bole mishti heshe 15 second-e boshe poro.”',
          replyText: 'Short & sweet, zero awkwardness!',
        },
      },
    },
    d1_intro_08: {
      title: 'Blurry ID Lanyard Photo',
      speakerName: 'Nusrat Apa',
      speakerRole: 'HR & People Lead',
      buildText: (c) =>
        `Ei nao tomar official ${c.name} lanyard! Chobi-ta 2009-er webcam mugshot-er moto hoise, ar ${c.location} HQ-r bhetore sobsomoy golay jhulano mandatory.`,
      choices: {
        wear_proud: {
          label: '“Proud-ly pore felo—lanyard badge energy unlocked, Apa!”',
          replyText: 'ID card golay jhulaye official hoye gelam Apa!',
        },
        crop_smirk: {
          label: '“Colleague-der sathe heshe bol: ‘Passport photo-r sathe at least milse!’”',
          replyText: 'Sobai nije-nijeder ID photo dekhiye hashchhe!',
        },
      },
    },
    d1_intro_09: {
      title: 'Keyboard-er Niche Mysterious Sticky Note',
      speakerName: 'Sajid Bhaiya',
      speakerRole: 'Senior Team Lead',
      buildText: (c) =>
        `${c.name}-er ${c.department} desk muchhar somoy keyboard-er niche ekta holud sticky note pele: "Master Sheet-er column Z kokhono touch korba na. Keno, kauke jiggesh korba na."`,
      choices: {
        heeed_warning: {
          label: '“Note-ta pocket-e rekhe shapoth nao kokhono column Z edit korba na.”',
          replyText: 'Previous person-er warning maantei hobe Bhaiya!',
        },
        ask_sajid_hint: {
          label: '“Sajid Bhaiya-ke casually dekhao ar jiggesh koro sheet-ta ke maintain korto.”',
          replyText: 'Sajid Bhaiya aste bollo: "Good catch, ami pore explain korbo."',
        },
      },
    },
    d1_intro_10: {
      title: 'Office Wi-Fi Password & Blocked Sites',
      speakerName: 'Sajid Bhaiya',
      speakerRole: 'Senior Team Lead',
      buildText: (c) =>
        `${c.name}-e welcome! IT matro tomake ${c.department} Wi-Fi password dilo ("${c.sector}@2026#NoYoutube"). Office LAN-e YouTube, Spotify ar job portal blocked.`,
      choices: {
        focus_mode: {
          label: '“Office-er spreadsheet eto thrilling hole YouTube lagbe keno!”',
          replyText: 'Pure focus mode on office Wi-Fi, Bhaiya!',
        },
        use_mobile_data: {
          label: '“Just Spotify-er jonno chupchap mobile data standby rakho.”',
          replyText: 'Lo-fi beats on headphones + mobile data = peace!',
        },
      },
    },
    d1_intro_11: {
      title: 'New Joiner 10:30 AM Singara Treat Tradition',
      speakerName: 'Rafiq Mama',
      speakerRole: 'Office Peon',
      buildText: (c) =>
        `Mama, ${c.name}-er ${c.department} team bole new joiner ashle naki Day 1-e singara-samucha treat dey! 6 jon colleague desk theke takaye achhe.`,
      choices: {
        buy_singara_treat: {
          label: '“Puro row-ke ৳150-er gorom singara ar cha khaoao!”',
          hint: 'Wallet -150, Politics +10',
          replyText: 'Ei nen Mama ৳150, sobaike gorom singara den!',
        },
        promise_first_salary: {
          label: '“Heshe first salary-r din mega biryani treat-er promise koro!”',
          replyText: 'First salary-tei boro treat hobe, promise!',
        },
        share_biscuits: {
          label: '“Bag theke ek packet Olympic biscuit ber kore share koro.”',
          replyText: 'Cha-er sathe biscuit share korlei mood fresh!',
        },
      },
    },
    d1_intro_12: {
      title: 'HR Email Signature Calibri Police',
      speakerName: 'Nusrat Apa',
      speakerRole: 'HR & People Lead',
      buildText: (c) =>
        `${c.name} theke kono email pathanor age tomar ${c.department} signature strictly Calibri 11pt navy blue ar amader ${c.sector} slogan diye set korba. Kamrul Sir dur thekei Arial dhore felen!`,
      choices: {
        exact_calibri: {
          label: '“Exact template copy-paste kore nijeke test email pathao, Apa!”',
          replyText: 'Pixel-perfect Calibri 11pt signature set kore disi Apa!',
        },
        thank_detail: {
          label: '“Day 1-ei formatting-er boka theke bachanor jonno Apa-ke thanks dao.”',
          replyText: 'Bhalo warning dilen Apa, bachay dilen!',
        },
      },
    },
    d1_intro_13: {
      title: 'Boss-er Cricket Team Loyalty Test',
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      buildText: (c) =>
        `Tomake ${c.name}-er prothom file dewar age ${c.department} culture-er boro proshno: aj rater BPL match-e tumi Dhaka, Cumilla, naki je jite tar supporter?`,
      choices: {
        support_boss_team: {
          label: '“Apni je team support koren ami-o tai Sir—apnar cricket sense sera!”',
          replyText: 'Kamrul Sir choura hashi dilen: "Smart boy/girl!"',
        },
        diplomatic_bd: {
          label: '“Bangladesh-er tiger-ra bhalo khellei ami protita six-e tali di, Sir!”',
          replyText: 'Safe & diplomatic answer—sobai matha narlo!',
        },
      },
    },
    d1_intro_14: {
      title: '40-Slide "We Are a Family" Orientation',
      speakerName: 'Nusrat Apa',
      speakerRole: 'HR & People Lead',
      buildText: (c) =>
        `${c.name}-er Day 1 deck-er 38 no. slide: "${c.sector}-e ${c.department} shudhu ekta team na—amra ekta family!" Projector-ta tana 45 minute dhore bho-bho korchhe.`,
      choices: {
        nod_take_notes: {
          label: '“Eye contact rekhe notebook-e ‘Family Values’ likhe rakho.”',
          replyText: 'HR tomar notebook dekhe khushi hoye matha narlen!',
        },
        sip_water_stay_zen: {
          label: '“Thanda pani khao ar mone mone 6 PM escape route plan koro.”',
          replyText: '40 slide jure matha thanda rakhlam!',
        },
      },
    },
    d1_intro_15: {
      title: 'Bashar Tiffin vs Hotel Biryani Debate',
      speakerName: 'Sajid Bhaiya',
      speakerRole: 'Senior Team Lead',
      buildText: (c) =>
        `${c.name} (${c.location})-e Day 1 lunch scene: ${c.department}-er ordhek lok ekta choto microwave-e bashar tiffin gorom kore, ar baki ordhek roj jhal kacchi order dey.`,
      choices: {
        join_tiffin_club: {
          label: '“Team Bashar Tiffin! Taka-o bache, dupurer ghum-o ashe na!”',
          replyText: 'Basha-r khabar-ei energy thakbe!',
        },
        join_biryani_crew: {
          label: '“Mix kore choli—networking-er jonno group lunch table-e boshi!”',
          replyText: 'Lunch table-ei sob department politics shikha jay!',
        },
      },
    },
    d1_intro_16: {
      title: 'Jammed Ricoh Copier Baptism',
      speakerName: 'Rafiq Mama',
      speakerRole: 'Office Peon',
      buildText: (c) =>
        `Mama! ${c.name}-er ${c.department} printer-ta abar paper jam korse! Proti new joiner-ke secret "tray 2 khule side-e alto chapor dewa" ritual shikhte hoy.`,
      choices: {
        learn_ritual: {
          label: '“Mama-r technique dekhe smooth-ly jam howa A4 kagoj ber koro!”',
          replyText: 'Printer chalu! Office hardware boshe chole ashse!',
        },
        help_staple: {
          label: '“Print-er stack dhore thako ar Mama-ke staple korte help koro.”',
          replyText: 'Rafiq Mama heshe bollen: "Apni toh boro helpful!"',
        },
      },
    },
    d1_intro_17: {
      title: 'Final_v2_FINAL_Approved_NEW.xlsx Handover',
      speakerName: 'Sajid Bhaiya',
      speakerRole: 'Senior Team Lead',
      buildText: (c) =>
        `Ei nao ${c.name}-er ${c.department} shared drive. Always "Report_Final_v2_FINAL_Approved_NEW.xlsx" khulba—bhuleo "Report_Final_FINAL.xlsx" na, ota 2023 saler!`,
      choices: {
        bookmark_exact_file: {
          label: '“Exact file-ta star kore rakho ar timestamped local backup nao!”',
          replyText: 'Wrong version-er trap-e ar porbo na Bhaiya!',
        },
        laugh_naming: {
          label: '“Heshe bolo: ‘Classic corporate versioning—ami fluent FINAL_v9 bujhi!’”',
          replyText: 'Sajid Bhaiya heshe bollen: "Tumi jaldi pick kore niba!"',
        },
      },
    },
    d1_intro_18: {
      title: 'Elevator Dress-Code Audit',
      speakerName: 'Nusrat Apa',
      speakerRole: 'HR & People Lead',
      buildText: (c) =>
        `${c.name}-er ${c.location} lobby reminder: ${c.department}-e Mon–Thu strict business formal. Blazer chara sneakers ba hoodie porlei HR-er bhru kuchke jabe.`,
      choices: {
        ironed_collar: {
          label: '“Proti weekday istri kora shirt ar tucked-in discipline, Apa!”',
          replyText: 'Dress code niye kono complaint paben na Apa!',
        },
        casual_friday_hope: {
          label: '“Got it Apa—Smart Casual Thursday/Friday-r jonno din guntesi!”',
          replyText: 'Weekend-er kachhe gele ektu relief pabo!',
        },
      },
    },
    d1_intro_19: {
      title: '48 Excel Tab Khola Silent Senior',
      speakerName: 'Sajid Bhaiya',
      speakerRole: 'Senior Team Lead',
      buildText: (c) =>
        `${c.name}-er ${c.department} bay-r konay ek senior boshe achhen jini 8:30 AM theke chokher polok felen nai ar onar 48-ta Excel tab khola. Kivabe ice break korba?`,
      choices: {
        quiet_respect: {
          label: '“Respectful nod dao ar proshno thakle tidy bullet list-e niye jeo.”',
          replyText: 'Smart move—disturb na korle senior-ra darun mentor hoy!',
        },
        focus_own_desk: {
          label: '“Nijer keyboard chupchap set kore onar focus match koro.”',
          replyText: 'Calm workspace energy established!',
        },
      },
    },
    d1_intro_20: {
      title: 'MD Glass-Cabin Corridor Etiquette',
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      buildText: (c) =>
        `${c.name}-er important floor rule: ${c.location}-e MD Sir-er glass cabin-er pash diye hatar somoy hate always notebook ba folder rakhba—khali hate relaxed hoye hatba na!`,
      choices: {
        decoy_folder: {
          label: '“Desk-e always ekta ‘Urgent Operations’ folder ready rakhbo, Sir!”',
          replyText: 'Cabin-er pash diye CEO-in-training-er moto hatbo, Sir!',
        },
        nod_hustle: {
          label: '“Druto hato ar bhab dekhao jeno Q4 KPI niye gobhir chintay acho!”',
          replyText: 'Busy posture 100% locked in Sir!',
        },
      },
    },
    d1_intro_21: {
      title: 'Dhaka Traffic Theke Bachar Secret Goli Shortcut',
      speakerName: 'Rafiq Mama',
      speakerRole: 'Office Peon',
      buildText: (c) =>
        `Mama, ${c.location}-er main road bikale ekdom jam hoye jay! ${c.name}-e join korsen jokhon, amar kachhe rickshaw-r ekta secret goli shortcut achhe—bolbo?`,
      choices: {
        take_shortcut: {
          label: '“Oboshshoi Mama! Roj bikale Dhaka jam theke 40 minute bachan!”',
          replyText: 'Ei shortcut toh life-saver Mama, dhonnobad!',
        },
        mark_bus_stop: {
          label: '“Kachher Metro ba bus drop point-tao dekhay den, Mama!”',
          replyText: 'Backup route ready thakle monsoon-eo tension nai!',
        },
      },
    },
    d1_intro_22: {
      title: 'Email CC & BCC Survival Drill',
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      buildText: (c) =>
        `${c.name}-e ${c.department}-er Day 1 communication rule: amake CC-te na rekhe kokhono external ${c.sector} email pathaba na—ar Reply All chapar age doshbar dekhba!`,
      choices: {
        cc_always: {
          label: '“Send chapar age To, CC ar attachment duibar check korbo, Sir!”',
          replyText: 'Zero Reply-All disasters on my watch, Sir!',
        },
        save_draft_check: {
          label: '“Age draft korbo, 30 second thamabo, tarpor recipient verify korbo.”',
          replyText: 'Safe & calm workflow, Sir!',
        },
      },
    },
    d1_intro_23: {
      title: 'Buzzword Probation KPI Sheet',
      speakerName: 'Nusrat Apa',
      speakerRole: 'HR & People Lead',
      buildText: (c) =>
        `Tomar ${c.name} (${c.department}) KPI form-e sign koro! Top goals: "Ownership", "Synergy", "Proactive Agility", ar "5 PM-er por Zero Pending Files".`,
      choices: {
        sign_enthusiastic: {
          label: '“Utsaho niye sign koro: ‘Synergy + Ownership amar middle name!’”',
          replyText: 'Full corporate spirit niye sign korlam, Apa!',
        },
        ask_metric: {
          label: '“Neatly sign koro ar bhodrobhabe jiggesh koro promotion-e kon kaaj beshi count hoy.”',
          replyText: 'Clear KPI bujhe niye sign korlam Apa!',
        },
      },
    },
    d1_intro_24: {
      title: '"Quick 5-Minute" 90-Minute Orientation Talk',
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      buildText: (c) =>
        `Kamrul Sir ${c.name}-e ${c.sector}-er ${c.department}-er "quick 5-minute" history bojhate whiteboard tanshen. Ekhon 68 minute cholche ar uni 12 no. box aklen.`,
      choices: {
        nod_fascinated: {
          label: '“Bolo ‘Ki inspiring growth journey, Sir!’ ar mon diye matha naro.”',
          replyText: 'Sir mohakhushi hoye finally sesh korlen!',
        },
        quiet_notes: {
          label: '“Sundor kore process box ako jate ghum na ashe ar engaged lage.”',
          replyText: 'Whiteboard diagram complete—asol kaajer jonno ready!',
        },
      },
    },
    d1_intro_25: {
      title: 'Birthday & bKash Chanda Tracker Signup',
      speakerName: 'Nusrat Apa',
      speakerRole: 'HR & People Lead',
      buildText: (c) =>
        `${c.name}-e welcome! ${c.department} sheet-e tomar birthday date likhe dao jate amader "Voluntary Birthday Cake & Farewell Gift" rotation-e add korte pari.`,
      choices: {
        cheerful_add: {
          label: '“Hashimukhe date likho—team celebration-ei toh mood bhalo thake!”',
          replyText: 'Date likhe disi Apa—cake-er din miss hobe na!',
        },
        budget_aware: {
          label: '“Bhodrobhabe date likho ar mone mone bKash wallet budget kosho.”',
          replyText: 'Wallet safety-o rakhbo, team-er satheo thakbo!',
        },
      },
    },
    d1_intro_26: {
      title: 'Hele Pora Office Chair Negotiation',
      speakerName: 'Rafiq Mama',
      speakerRole: 'Office Peon',
      buildText: (c) =>
        `Mama, ${c.department} desk-e apnar chair-ta ektu bame hele thake! ${c.name}-er store room-e ekta bhalo cushioned swivel chair achhe—change kore dibo?`,
      choices: {
        swap_chair: {
          label: '“Oboshshoi Mama! Day 1-ei amar komor-ta bachan please!”',
          replyText: 'Smooth swivel chair set! Komor beche gelo Mama!',
        },
        share_credit: {
          label: '“Swap koro ar Mama-ke purono chair-ta chupchap shorate help koro.”',
          replyText: 'Rafiq Mama haslen: "Ekdom bhodro manush!"',
        },
      },
    },
    d1_intro_27: {
      title: 'Former Staff-er Jonno Desk Intercom Bajchhe',
      speakerName: 'Sajid Bhaiya',
      speakerRole: 'Senior Team Lead',
      buildText: (c) =>
        `Ring-ring! Tomar notun ${c.name} desk-er intercom onno floor theke bar bar bajchhe—sobai ${c.department}-er ager loktake khujchhe je last Thursday resign dise.`,
      choices: {
        polite_redirect: {
          label: '“Smartly answer dao: ‘New joiner bolchi—kivabe help korte pari?’”',
          replyText: 'Day 1 thekei professional caller impression locked in!',
        },
        log_caller: {
          label: '“Sticky note-e message likhe Sajid Bhaiya-r sathe check koro.”',
          replyText: 'Kono follow-up miss hoy nai—Sajid Bhaiya thumbs up dilen!',
        },
      },
    },
    d1_intro_28: {
      title: 'Load-Shedding & IPS Ctrl+S Drill',
      speakerName: 'Sajid Bhaiya',
      speakerRole: 'Senior Team Lead',
      buildText: (c) =>
        `Blink! ${c.name}-er generator on howar age ${c.location}-er current 2 second-er jonno flicker korlo. ${c.department}-e proti 90 second-e Ctrl+S chapa muscle memory!`,
      choices: {
        autosave_on: {
          label: '“AutoSave on koro ar nervous pianist-er moto Ctrl+S chapo!”',
          replyText: 'Ekta cell-o harabe na load-shedding-e!',
        },
        check_ups: {
          label: '“Battery backup check koro ar backup hishebe mobile hotspot ready rakho.”',
          replyText: 'Backup ready—zero outage panic!',
        },
      },
    },
    d1_intro_29: {
      title: '14-Floor Lift-e Leadership-er Sathe Small Talk',
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      buildText: (c) =>
        `Tumi ${c.name}-er ${c.location} lift-e uthe dekhla MD Sir ar Kamrul Sir thik tomar pashei ${c.department}-e jachhen. Awkward 20-second silence!`,
      choices: {
        polite_salam: {
          label: '“Confident-ly bolo ‘Assalamu Alaikum Sir, Day 1 niye khub excited!’”',
          replyText: 'MD Sir warmly matha narlen: "Welcome aboard!"',
        },
        hold_door_button: {
          label: '“Politely onader floor button chepe smoothly pashe shore darao.”',
          replyText: 'Effortless corporate etiquette!',
        },
      },
    },
    d1_intro_30: {
      title: 'Payroll Bank Account & 14 Passport Photos',
      speakerName: 'Nusrat Apa',
      speakerRole: 'HR & People Lead',
      buildText: (c) =>
        `${c.department}-er jonno ${c.name}-er last onboarding checklist: NID photocopy, TIN certificate, nominee form, ar payroll-er jonno blue background-er aro 4 copy passport photo!`,
      choices: {
        folder_ready: {
          label: '“Age thekei shajano clear file-ta hate tule dao—sob copy attached!”',
          replyText: 'Nusrat Apa khushi hoye bollen: "Most organized Day 1 hire ever!"',
        },
        confirm_payday: {
          label: '“Form joma dao ar bhodrobhabe salary cycle date-ta confirm koro.”',
          replyText: 'Salary cycle clear, file complete!',
        },
      },
    },
    d1_intro_31: {
      title: 'Tong-er Dokan Day 1 Unofficial Briefing',
      speakerName: 'Rafiq Mama',
      speakerRole: 'Office Peon',
      buildText: (c) =>
        `Nicher tong-e eshe ${c.name}-er asol golpo shunle: ${c.department}-e ke boss-er favorite, kon senior credit ney, ar kon time-e Kamrul Sir round dey!`,
      choices: {
        listen_memorize: {
          label: '“Chupchap shono, wise-ly matha naro, ar office-er cha-er proshongsha koro!”',
          replyText: 'Tong-e chup kore shona-i best strategy!',
        },
        head_up_early: {
          label: '“Sobaike thanks diye 3 minute agei upore desk-e uthe jao.”',
          replyText: 'Intel nilam, ekhon sharp desk-e boshlam!',
        },
      },
    },
    d1_intro_32: {
      title: '6 PM Deadline & Office Culture Briefing',
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      buildText: (c) => {
        const tierNote =
          c.cultureTier === 'heaven'
            ? 'Ekhane sobai asolei ekjon arekjonke support kore—Health regen bhalo ar deadline-o tolerant, tobe 5 PM discipline ekhono matter kore!'
            : c.cultureTier === 'hell'
            ? 'Eta ekta pressure-cooker Hell tower: desk alert khub fast bare ar late overtime-e extra Sanity kome!'
            : 'Senior-der desk-e yellow (!) ar red (!!) alert-e chokh rakhba—Boss Favor-er jonno 6:00 PM-er age submit korba!';
        return `${c.name} (${c.sector})-e ${c.department}-er final briefing: ${tierNote} First shift-e clock-in korte ready?`;
      },
      choices: {
        early_submissions: {
          label: '“Ready Sir! Early submissions ar zero task bombs!”',
          replyText: '6:00 PM-er agei sob submit korbo Sir!',
        },
        pace_sanity: {
          label: '“Locked in Sir! Health ar Politics duitai balanced rakhbo!”',
          replyText: 'Game plan ready—cholo survive kori ar upore uthi!',
        },
      },
    },
  },
};
