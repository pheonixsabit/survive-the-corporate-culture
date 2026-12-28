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
  'bn' | 'en',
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
  en: {
    d1_intro_01: {
      title: 'Biometric Thumbprint Scanner Rejection',
      speakerName: 'Ms. Nusrat',
      speakerRole: 'HR & People Lead',
      buildText: (c) =>
        `Welcome to ${c.name} (${c.location})! First Day 1 hurdle: our biometric machine rejected your sweaty thumb three times at the ${c.department} door. The security guard is watching.`,
      choices: {
        wipe_thumb: {
          label: '“Wipe my thumb on a tissue and register both index fingers, Ms. Nusrat!”',
          replyText: 'It finally beeped, Ms. Nusrat! 8:59 AM punch confirmed!',
        },
        joke_scanner: {
          label: '“Looks like the scanner needs a cup of tea, Ms. Nusrat!”',
          replyText: 'Haha, I’ll have Rafiq wipe it clean right away.',
        },
        sigh_queue: {
          label: '“Stand quietly in the 9:01 AM punch line and breathe.”',
          replyText: 'Stood patiently in line and got registered.',
        },
      },
    },
    d1_intro_02: {
      title: 'Sir vs. Senior Hierarchy Guide',
      speakerName: 'Sajid',
      speakerRole: 'Senior Team Lead',
      buildText: (c) =>
        `Psst, welcome to ${c.department} at ${c.name}! Quick survival lesson before you open your mouth: anyone two grades above you is "Sir" or "Ma'am"—never address them casually in front of management.`,
      choices: {
        memorize_chart: {
          label: '“Noted! Memorizing the hierarchy chart right now!”',
          replyText: 'Crystal clear—zero risk of using the wrong title!',
        },
        ask_boss_pref: {
          label: '“Should I call Kamrul Sir ‘Boss’ or ‘Sir’ in emails?”',
          replyText: 'Always "Dear Sir"—got it!',
        },
      },
    },
    d1_intro_03: {
      title: 'Added to 6 Official WhatsApp Groups',
      speakerName: 'Sajid',
      speakerRole: 'Senior Team Lead',
      buildText: (c) =>
        `Ping! You just got added to 6 WhatsApp groups for ${c.name}: "${c.department} Ops", "${c.sector} War Room", "Morning Punch Check", "Urgent-ASAP", "Birthday Pool", and "Tea Break Sync".`,
      choices: {
        thumbs_up_all: {
          label: '“Send 👍 in all 6 groups and pin the War Room chat!”',
          replyText: 'Joined and noted in all 6 groups!',
        },
        mute_tong: {
          label: '“Pin Ops & War Room, quietly mute Birthday & Tea Break for 8 hours.”',
          replyText: 'Pinned the important ones—peace at last!',
        },
      },
    },
    d1_intro_04: {
      title: 'Rafiq’s First Milk Tea Diplomacy',
      speakerName: 'Rafiq',
      speakerRole: 'Office Peon',
      buildText: (c) =>
        `Good morning! Welcome to ${c.name}'s ${c.department} floor! I'm Rafiq. I hold all the secret intel in this office—would you like milk tea or black tea today?`,
      choices: {
        doodh_cha: {
          label: '“One strong cup of milk tea, Rafiq! Saving your number right now.”',
          replyText: 'Rafiq, you’re officially my Day 1 ally!',
        },
        lal_cha: {
          label: '“Black tea with lemon, Rafiq—and keep me posted on the boss’s mood!”',
          replyText: 'Fresh black tea and floor updates—I need both!',
        },
      },
    },
    d1_intro_05: {
      title: 'IT Celeron Laptop Handover',
      speakerName: 'Ms. Nusrat',
      speakerRole: 'HR & People Lead',
      buildText: (c) =>
        `IT just dropped off your ${c.name} workstation for ${c.department}: a 2017 laptop with 4GB RAM, three missing keycaps, and a charger wrapped in black electrical tape.`,
      choices: {
        smile_accept: {
          label: '“Thank you, Ms. Nusrat! A true craftsman never blames the hardware!”',
          replyText: 'I’ll run 40 Excel tabs on this 4GB RAM if I have to!',
        },
        ask_it_ram: {
          label: '“Sign the asset form & politely whisper to IT for an extra mouse.”',
          replyText: 'Asset form signed, and IT arranged a spare mouse!',
        },
      },
    },
    d1_intro_06: {
      title: '16°C Arctic AC Desk Seat',
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      buildText: (c) =>
        `Your new ${c.department} desk at ${c.name} sits directly under the 16°C central AC vent. Outside ${c.location} it is 36°C; inside feels like a frozen cold storage.`,
      choices: {
        embrace_ac: {
          label: '“Love the chill, Sir! Keeps my spreadsheets crisp!”',
          replyText: 'Feels just like a European office, Sir!',
        },
        ask_blazer_rule: {
          label: '“Keep a formal blazer on my chair back for AC survival.”',
          replyText: 'A formal blazer keeps me warm and dress-code compliant!',
        },
      },
    },
    d1_intro_07: {
      title: 'Mandatory Morning Huddle Self-Introduction',
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      buildText: (c) =>
        `Attention ${c.department}! Before we start at ${c.name}, our new joiner will give a 30-second "high-energy" intro plus one fun fact in front of all 14 teammates.`,
      choices: {
        fun_fact_excel: {
          label: '“Hi team! Fun fact: I dream in VLOOKUP & love deadlines!”',
          replyText: 'Everyone is clapping—solid first impression!',
        },
        fun_fact_cricket: {
          label: '“Excited to learn from you all—and always down for tea-stall cricket talk!”',
          replyText: 'That put a smile on the whole team’s faces!',
        },
        short_polite: {
          label: '“Keep it crisp, smile warmly, and sit down in 15 seconds.”',
          replyText: 'Short & sweet, zero awkwardness!',
        },
      },
    },
    d1_intro_08: {
      title: 'Blurry ID Lanyard Photo',
      speakerName: 'Ms. Nusrat',
      speakerRole: 'HR & People Lead',
      buildText: (c) =>
        `Here is your official ${c.name} lanyard! Your photo looks like a 2009 webcam mugshot, and HR requires it visible around your neck everywhere inside ${c.location} HQ.`,
      choices: {
        wear_proud: {
          label: '“Wear it proudly—lanyard badge energy unlocked, Ms. Nusrat!”',
          replyText: 'ID card around my neck—officially one of the team!',
        },
        crop_smirk: {
          label: '“Laugh it off with colleagues: ‘At least it matches my passport photo!’”',
          replyText: 'Everyone is comparing their own ID photos and laughing!',
        },
      },
    },
    d1_intro_09: {
      title: 'Mysterious Sticky Note Under Keyboard',
      speakerName: 'Sajid',
      speakerRole: 'Senior Team Lead',
      buildText: (c) =>
        `While wiping your ${c.department} desk at ${c.name}, you find a yellow sticky note taped under the keyboard: "NEVER touch column Z in the Master Sheet. Ask nobody why."`,
      choices: {
        heeed_warning: {
          label: '“Pocket the note & swear an oath never to edit column Z.”',
          replyText: 'Definitely obeying the previous employee’s warning!',
        },
        ask_sajid_hint: {
          label: '“Show Sajid casually & ask who maintained this sheet.”',
          replyText: 'Sajid whispered: "Good catch, I’ll explain later."',
        },
      },
    },
    d1_intro_10: {
      title: 'Office Wi-Fi Password & Blocked Sites',
      speakerName: 'Sajid',
      speakerRole: 'Senior Team Lead',
      buildText: (c) =>
        `Welcome to ${c.name}! IT just gave you the ${c.department} Wi-Fi password ("${c.sector}@2026#NoYoutube"). YouTube, Spotify, and job portals are blocked on office LAN.`,
      choices: {
        focus_mode: {
          label: '“Who needs YouTube when office spreadsheets are this thrilling!”',
          replyText: 'Pure focus mode on office Wi-Fi!',
        },
        use_mobile_data: {
          label: '“Quietly keep mobile data on standby just for Spotify.”',
          replyText: 'Lo-fi beats on headphones + mobile data = peace!',
        },
      },
    },
    d1_intro_11: {
      title: 'New Joiner 10:30 AM Snack Treat Tradition',
      speakerName: 'Rafiq',
      speakerRole: 'Office Peon',
      buildText: (c) =>
        `Hey, the ${c.department} team at ${c.name} says every new joiner brings hot samosas and snacks on Day 1! Six colleagues are peeking over from their desks.`,
      choices: {
        buy_singara_treat: {
          label: '“Treat the whole row to ৳150 hot samosas & tea!”',
          hint: 'Wallet -150, Politics +10',
          replyText: 'Here’s ৳150, Rafiq—bring hot samosas for everyone!',
        },
        promise_first_salary: {
          label: '“Laugh & promise a mega biryani treat on first salary day!”',
          replyText: 'Big treat coming on first payday, I promise!',
        },
        share_biscuits: {
          label: '“Bring out a pack of Olympic biscuits from your bag instead.”',
          replyText: 'Sharing biscuits over tea lifted everyone’s mood!',
        },
      },
    },
    d1_intro_12: {
      title: 'HR Email Signature Calibri Police',
      speakerName: 'Ms. Nusrat',
      speakerRole: 'HR & People Lead',
      buildText: (c) =>
        `Before sending any email from ${c.name}, set your ${c.department} signature strictly to Calibri 11pt navy blue with our ${c.sector} slogan. Kamrul Sir spots Arial from across the floor!`,
      choices: {
        exact_calibri: {
          label: '“Copy-paste the exact template & test-send it to myself, Ms. Nusrat!”',
          replyText: 'Pixel-perfect Calibri 11pt signature is all set!',
        },
        thank_detail: {
          label: '“Thank Ms. Nusrat for saving me from a Day 1 formatting scolding.”',
          replyText: 'Great heads-up, Ms. Nusrat—you just saved me!',
        },
      },
    },
    d1_intro_13: {
      title: 'Boss’s Cricket Team Loyalty Test',
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      buildText: (c) =>
        `Before we assign your first ${c.name} file—big question for ${c.department} culture: BPL match tonight—do you support Dhaka, Cumilla, or whichever team wins?`,
      choices: {
        support_boss_team: {
          label: '“Always whichever team you back, Sir—you clearly know cricket!”',
          replyText: 'Kamrul Sir smiled wide: "Smart hire!"',
        },
        diplomatic_bd: {
          label: '“As long as the Bangladesh Tigers shine, I cheer every six, Sir!”',
          replyText: 'Safe & diplomatic answer—everyone nodded!',
        },
      },
    },
    d1_intro_14: {
      title: '40-Slide "We Are a Family" Orientation',
      speakerName: 'Ms. Nusrat',
      speakerRole: 'HR & People Lead',
      buildText: (c) =>
        `Slide 38 of ${c.name}’s Day 1 deck: "In ${c.sector}, ${c.department} isn't just a team—we are a family!" The projector has been humming for 45 minutes straight.`,
      choices: {
        nod_take_notes: {
          label: '“Scribble ‘Family Values’ in your notebook while making eye contact.”',
          replyText: 'HR nodded approvingly at your notebook!',
        },
        sip_water_stay_zen: {
          label: '“Sip cold water & mentally plan your 6 PM escape route.”',
          replyText: 'Calm mind preserved through all 40 slides!',
        },
      },
    },
    d1_intro_15: {
      title: 'Lunch Box vs. Hotel Biryani Debate',
      speakerName: 'Sajid',
      speakerRole: 'Senior Team Lead',
      buildText: (c) =>
        `Day 1 lunch preview at ${c.name} (${c.location}): half of ${c.department} heats home-cooked lunch boxes in one tiny microwave, and the other half orders spicy biryani every day.`,
      choices: {
        join_tiffin_club: {
          label: '“Team Home-Cooked Lunch! Saves cash and prevents afternoon sleepiness!”',
          replyText: 'Home-cooked food keeps my energy steady!',
        },
        join_biryani_crew: {
          label: '“Mix it up—join the group lunch table to network!”',
          replyText: 'The lunch table is where you really learn office politics!',
        },
      },
    },
    d1_intro_16: {
      title: 'Jammed Ricoh Copier Baptism',
      speakerName: 'Rafiq',
      speakerRole: 'Office Peon',
      buildText: (c) =>
        `Uh-oh! The ${c.department} printer at ${c.name} jammed again! Every new joiner has to learn the secret "open tray 2, tap the side gently" ritual.`,
      choices: {
        learn_ritual: {
          label: '“Watch Rafiq’s technique & clear the jammed A4 sheet smoothly!”',
          replyText: 'Printer’s back online! Office hardware officially tamed!',
        },
        help_staple: {
          label: '“Hold the stack of prints & help Rafiq staple them neatly.”',
          replyText: 'Rafiq grinned: "You’re really helpful!"',
        },
      },
    },
    d1_intro_17: {
      title: 'Final_v2_FINAL_Approved_NEW.xlsx Handover',
      speakerName: 'Sajid',
      speakerRole: 'Senior Team Lead',
      buildText: (c) =>
        `Here is the shared ${c.department} drive for ${c.name}. Always open "Report_Final_v2_FINAL_Approved_NEW.xlsx"—never "Report_Final_FINAL.xlsx", that one belongs to 2023!`,
      choices: {
        bookmark_exact_file: {
          label: '“Star the exact file & keep a timestamped local backup!”',
          replyText: 'Not falling into the wrong-version trap!',
        },
        laugh_naming: {
          label: '“Smile: ‘Classic corporate versioning—I speak fluent FINAL_v9!’”',
          replyText: 'Sajid laughed: "You’ll pick things up fast!"',
        },
      },
    },
    d1_intro_18: {
      title: 'Elevator Dress-Code Audit',
      speakerName: 'Ms. Nusrat',
      speakerRole: 'HR & People Lead',
      buildText: (c) =>
        `Quick ${c.location} lobby reminder for ${c.name}: Mon–Thu is strict business formal in ${c.department}. Sneakers or hoodies without a blazer earn an instant HR eyebrow raise.`,
      choices: {
        ironed_collar: {
          label: '“Ironed shirt & tucked-in discipline every single weekday, Ms. Nusrat!”',
          replyText: 'Zero dress-code complaints from me!',
        },
        casual_friday_hope: {
          label: '“Got it—counting down to Smart Casual Thursday/Friday!”',
          replyText: 'Just waiting for the end-of-week dress-code relief!',
        },
      },
    },
    d1_intro_19: {
      title: 'Silent Senior with 48 Excel Tabs',
      speakerName: 'Sajid',
      speakerRole: 'Senior Team Lead',
      buildText: (c) =>
        `Over in the corner of ${c.name}’s ${c.department} bay sits a senior who hasn't blinked since 8:30 AM and has 48 open Excel tabs. How do you break the ice?`,
      choices: {
        quiet_respect: {
          label: '“Give a respectful nod & bring questions only in a tidy bullet list.”',
          replyText: 'Smart move—uninterrupted seniors become great mentors!',
        },
        focus_own_desk: {
          label: '“Set up your own keyboard quietly and match their focus.”',
          replyText: 'Calm workspace energy established!',
        },
      },
    },
    d1_intro_20: {
      title: 'MD Glass-Cabin Corridor Etiquette',
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      buildText: (c) =>
        `Important ${c.name} floor rule: when walking past the MD’s glass cabin in ${c.location}, always carry a notebook or folder—never walk empty-handed looking relaxed!`,
      choices: {
        decoy_folder: {
          label: '“Keep a clean ‘Urgent Operations’ folder ready on my desk, Sir!”',
          replyText: 'Walking past the cabin like a CEO-in-training, Sir!',
        },
        nod_hustle: {
          label: '“Walk briskly and look deeply focused on Q4 KPIs!”',
          replyText: 'Busy posture 100% locked in, Sir!',
        },
      },
    },
    d1_intro_21: {
      title: 'Secret Back-Alley Shortcut Out of Dhaka Traffic',
      speakerName: 'Rafiq',
      speakerRole: 'Office Peon',
      buildText: (c) =>
        `Hey, the main road in ${c.location} gets completely jammed every evening! Now that you’ve joined ${c.name}, I know a secret rickshaw back-alley shortcut—want to hear it?`,
      choices: {
        take_shortcut: {
          label: '“Yes, Rafiq! Save me 40 minutes of Dhaka gridlock every evening!”',
          replyText: 'This shortcut is a lifesaver, Rafiq—thank you!',
        },
        mark_bus_stop: {
          label: '“Also show me the nearest Metro / bus drop point, Rafiq!”',
          replyText: 'With a backup route ready, even monsoon rain won’t stress me!',
        },
      },
    },
    d1_intro_22: {
      title: 'Email CC & BCC Survival Drill',
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      buildText: (c) =>
        `Day 1 ${c.department} communication rule at ${c.name}: never send external ${c.sector} emails without keeping me in CC—and watch carefully before hitting Reply All!`,
      choices: {
        cc_always: {
          label: '“Double-check To, CC, and attachments twice before hitting Send, Sir!”',
          replyText: 'Zero Reply-All disasters on my watch, Sir!',
        },
        save_draft_check: {
          label: '“I will draft first, wait 30 seconds, then verify recipients.”',
          replyText: 'Safe & calm workflow, Sir!',
        },
      },
    },
    d1_intro_23: {
      title: 'Buzzword Probation KPI Sheet',
      speakerName: 'Ms. Nusrat',
      speakerRole: 'HR & People Lead',
      buildText: (c) =>
        `Please sign your ${c.name} (${c.department}) KPI form! Top goals: "Ownership", "Synergy", "Proactive Agility", and "Zero Pending Files After 5 PM".`,
      choices: {
        sign_enthusiastic: {
          label: '“Sign enthusiastically: ‘Synergy + Ownership is my middle name!’”',
          replyText: 'Signed with full corporate spirit!',
        },
        ask_metric: {
          label: '“Sign neatly & ask politely which tasks count most toward promotion.”',
          replyText: 'Clear KPIs understood and signed!',
        },
      },
    },
    d1_intro_24: {
      title: '"Quick 5-Minute" 90-Minute Orientation Talk',
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      buildText: (c) =>
        `Kamrul Sir pulled up a whiteboard at ${c.name} for a "quick 5-minute" history of ${c.department} in ${c.sector}. It is now minute 68 and he just drew Box #12.`,
      choices: {
        nod_fascinated: {
          label: '“Say ‘What an inspiring growth journey, Sir!’ and nod intently.”',
          replyText: 'Sir looked thrilled and finally wrapped up!',
        },
        quiet_notes: {
          label: '“Sketch neat process boxes so you stay awake & look engaged.”',
          replyText: 'Whiteboard diagram complete—ready for real work!',
        },
      },
    },
    d1_intro_25: {
      title: 'Birthday & bKash Gift Pool Signup',
      speakerName: 'Ms. Nusrat',
      speakerRole: 'HR & People Lead',
      buildText: (c) =>
        `Welcome to ${c.name}! Drop your birthday date in the ${c.department} sheet so we can add you to our "Voluntary Birthday Cake & Farewell Gift" rotation.`,
      choices: {
        cheerful_add: {
          label: '“Add my date cheerfully—team celebrations keep spirits high!”',
          replyText: 'Date added—never missing cake day!',
        },
        budget_aware: {
          label: '“Add date politely while silently budgeting your bKash wallet.”',
          replyText: 'Keeping my wallet safe while staying a team player!',
        },
      },
    },
    d1_intro_26: {
      title: 'Leaning Office Chair Negotiation',
      speakerName: 'Rafiq',
      speakerRole: 'Office Peon',
      buildText: (c) =>
        `Hey, your chair at the ${c.department} desk leans a little to the left! There’s a nicely cushioned swivel chair in the ${c.name} storeroom—want me to swap it?`,
      choices: {
        swap_chair: {
          label: '“Oh yes, Rafiq! Please save my lower back on Day 1!”',
          replyText: 'Smooth swivel chair installed—my lower back is saved!',
        },
        share_credit: {
          label: '“Swap it & help Rafiq roll the old one out quietly.”',
          replyText: 'Rafiq smiled: "What a polite person!"',
        },
      },
    },
    d1_intro_27: {
      title: 'Desk Intercom Ringing for Former Staff',
      speakerName: 'Sajid',
      speakerRole: 'Senior Team Lead',
      buildText: (c) =>
        `Ring-ring! The intercom on your new ${c.name} desk keeps ringing from other floors asking for the previous ${c.department} person who resigned last Thursday.`,
      choices: {
        polite_redirect: {
          label: '“Answer crisply: ‘New joiner here—how can I assist you today?’”',
          replyText: 'Professional caller impression locked in from Day 1!',
        },
        log_caller: {
          label: '“Take a neat sticky note message & check with Sajid.”',
          replyText: 'No missed follow-ups—Sajid gave a thumbs up!',
        },
      },
    },
    d1_intro_28: {
      title: 'Load-Shedding & Power Backup Ctrl+S Drill',
      speakerName: 'Sajid',
      speakerRole: 'Senior Team Lead',
      buildText: (c) =>
        `Blink! The ${c.location} power grid just flickered for 2 seconds while ${c.name}’s generator kicked in. In ${c.department}, pressing Ctrl+S every 90 seconds is muscle memory!`,
      choices: {
        autosave_on: {
          label: '“Turn on AutoSave AND tap Ctrl+S like a nervous pianist!”',
          replyText: 'Not losing a single cell to a power outage!',
        },
        check_ups: {
          label: '“Check battery backup & keep mobile hotspot ready just in case.”',
          replyText: 'Backup ready—zero outage panic!',
        },
      },
    },
    d1_intro_29: {
      title: '14-Floor Elevator Small Talk with Leadership',
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      buildText: (c) =>
        `You step into the ${c.location} elevator at ${c.name} and realize the MD & Kamrul Sir are standing right beside you heading up to ${c.department}. Awkward 20-second silence!`,
      choices: {
        polite_salam: {
          label: '“Offer a confident ‘Good morning, Sir—excited for Day 1!’”',
          replyText: 'The MD nodded warmly: "Welcome aboard!"',
        },
        hold_door_button: {
          label: '“Politely press their floor button & step back smoothly.”',
          replyText: 'Effortless corporate etiquette!',
        },
      },
    },
    d1_intro_30: {
      title: 'Payroll Bank Account & 14 Passport Photos',
      speakerName: 'Ms. Nusrat',
      speakerRole: 'HR & People Lead',
      buildText: (c) =>
        `Last ${c.name} onboarding checklist for ${c.department}: NID photocopy, TIN certificate, nominee form, and 4 more passport-size photos with blue background for payroll!`,
      choices: {
        folder_ready: {
          label: '“Hand over your pre-sorted clear file—all copies already attached!”',
          replyText: 'Ms. Nusrat beamed: "Most organized Day 1 hire ever!"',
        },
        confirm_payday: {
          label: '“Submit forms & politely confirm salary cycle date.”',
          replyText: 'Salary cycle clear, file complete!',
        },
      },
    },
    d1_intro_31: {
      title: 'Street Tea Stall Day 1 Unofficial Briefing',
      speakerName: 'Rafiq',
      speakerRole: 'Office Peon',
      buildText: (c) =>
        `Down at the corner tea stall, you hear the real story about ${c.name}: who the boss favors in ${c.department}, which senior takes the credit, and what time Kamrul Sir does his floor rounds!`,
      choices: {
        listen_memorize: {
          label: '“Listen silently, nod wisely, and praise the office tea!”',
          replyText: 'Listening quietly at the tea stall is the best strategy!',
        },
        head_up_early: {
          label: '“Thank everyone & head back upstairs 3 minutes early.”',
          replyText: 'Got the intel—now back at my desk nice and sharp!',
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
            ? 'People actually support each other here—great Health regen & patient deadlines, though 5 PM discipline still matters!'
            : c.cultureTier === 'hell'
            ? 'This is a pressure-cooker Hell tower: desk alerts escalate FAST and late overtime drains extra Sanity!'
            : 'Watch your seniors’ desks for yellow (!) and red (!!) alerts—submit before 6:00 PM for Boss Favor!';
        return `Final ${c.department} briefing at ${c.name} (${c.sector}): ${tierNote} Ready to clock in on your first shift?`;
      },
      choices: {
        early_submissions: {
          label: '“Ready Sir! Early submissions & zero task bombs!”',
          replyText: 'I’ll submit everything before 6:00 PM, Sir!',
        },
        pace_sanity: {
          label: '“Locked in Sir! Keeping Health & Politics balanced too!”',
          replyText: 'Game plan ready—let’s survive & climb!',
        },
      },
    },
  },
};
