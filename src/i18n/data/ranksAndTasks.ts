import type { ScenarioTranslation } from '../types';

export const RANK_TITLES: Record<'bn' | 'banglish', Record<number, string>> = {
  bn: {
    0: 'ইন্টার্ন',
    1: 'কন্ট্রাকচুয়াল',
    2: 'কন্ট্রাক্ট পারসন',
    3: 'ফুল-টাইম',
    4: 'মিড-লেভেল সিনিয়র',
    5: 'অ্যাসিস্ট্যান্ট ম্যানেজার',
    6: 'ডেপুটি ম্যানেজার',
    7: 'ম্যানেজার',
    8: 'চিফ অব ম্যানেজার',
    9: 'অ্যাসোসিয়েট জেনারেল ম্যানেজার',
    10: 'ডেপুটি জেনারেল ম্যানেজার',
    11: 'জেনারেল ম্যানেজার',
    12: 'অ্যাসিস্ট্যান্ট ভাইস প্রেসিডেন্ট',
    13: 'ভাইস প্রেসিডেন্ট',
    14: 'সিনিয়র ভাইস প্রেসিডেন্ট',
    15: 'ডিএমডি',
    16: 'এমডি',
    17: 'চেয়ারম্যান',
  },
  banglish: {
    0: 'Intern',
    1: 'Contractual',
    2: 'Contract Person',
    3: 'Full-time',
    4: 'Mid-level Senior',
    5: 'Assistant Manager',
    6: 'Deputy Manager',
    7: 'Manager',
    8: 'Chief of Manager',
    9: 'Associate General Manager',
    10: 'Deputy General Manager',
    11: 'General Manager',
    12: 'Assistant Vice President',
    13: 'Vice President',
    14: 'Senior Vice President',
    15: 'DMD',
    16: 'MD',
    17: 'Chairman',
  },
};

export const NORMAL_TASK_TRANSLATIONS: Record<
  'bn' | 'banglish',
  Record<string, { title: string; description: string }>
> = {
  bn: {
    task_biometric_sheet: {
      title: 'বায়োমেট্রিক শিট আপডেট',
      description: 'এইচআর দেখার আগেই এক্সেলে ৪২টা লেট-পাঞ্চের অজুহাত মিলিয়ে ফেলো।',
    },
    task_pls_find_attached: {
      title: '"Pls Find Attached" মেইল পাঠানো',
      description: 'সাবজেক্টে "Gentle Reminder" লিখে একই পিডিএফ ৬ বার ফরোয়ার্ড করো।',
    },
    task_photocopy_tender: {
      title: 'টেন্ডার ডকুমেন্ট ফটোকপি',
      description: 'জ্যাম হয়ে যাওয়া রিকো ফটোকপি মেশিনের পাশে দাঁড়িয়ে ৩০০ পাতা স্পাইরাল বাইন্ডিং করো।',
    },
    task_singara_cha: {
      title: 'সিঙ্গারা আর চা আনা',
      description: 'কামরুল স্যারের বিকেল ৪টার নাশতার জন্য নিচের টং-এর দোকানে দৌড় দাও।',
    },
    task_overtime_voucher: {
      title: 'কনভেয়েন্স বিল ক্লেইম',
      description: 'গত মাসের লেট নাইটের রিকশা আর পাঠাও ভাউচার জমা দাও।',
    },
  },
  banglish: {
    task_biometric_sheet: {
      title: 'Biometric Sheet Update Koro',
      description: 'HR dekhar agei Excel-e 42-ta late-punch excuse milai felo.',
    },
    task_pls_find_attached: {
      title: '"Pls Find Attached" Pathao',
      description: 'Subject-e "Gentle Reminder" diye same PDF 6 bar forward koro.',
    },
    task_photocopy_tender: {
      title: 'Tender Docs Photocopy',
      description: 'Jam hoye thaka Ricoh copier-er pashe daraye 300 page spiral binding koro.',
    },
    task_singara_cha: {
      title: 'Singara ar Cha Niye Asho',
      description: 'Kamrul Sir-er bikel 4-tar snack break-er jonno nicher tong-e dour dao.',
    },
    task_overtime_voucher: {
      title: 'Conveyance Bill Claim Koro',
      description: 'Last month-er late night-er rickshaw ar Pathao voucher joma dao.',
    },
  },
};

export const EASTER_EGG_SCENARIO_TRANSLATIONS: Record<
  'bn' | 'banglish',
  Record<string, ScenarioTranslation>
> = {
  bn: {
    sc_ee_harassment: {
      title: 'অগ্রহণযোগ্য সীমালঙ্ঘন',
      nodes: {
        n1: {
          speakerName: 'সিনিয়র ম্যানেজার',
          speakerRole: 'ডিপার্টমেন্ট ম্যানেজার',
          text: 'অফিস টাইম শেষ হয়ে গেছে, ফ্লোর প্রায় ফাঁকা। তোমার ম্যানেজার কেবিনের দরজা বন্ধ করে অবমাননাকর ব্যক্তিগত মন্তব্য করেন এবং সরাসরি হুমকি দেন: "তোমার কনফার্মেশন আর পরের অ্যাপ্রাইজাল আমার টেবিল হয়েই যাবে। চুপচাপ থেকো আর সহযোগিতা করো।"',
          choices: {
            c_ee_harass_stand: {
              label: 'ঘটনাটি নথিভুক্ত করো, হুমকি প্রত্যাখ্যান করো এবং আনুষ্ঠানিক অভিযোগ দাও',
              hint: 'দৃঢ় অবস্থান নাও (সিক্রেট এন্ডিং #৩১ ট্রিগার হতে পারে)',
              replyText:
                'আমি কোনো ধরনের ভয়ভীতি বা অসদাচরণ মেনে নেব না। আমি এই ঘটনাটি নথিভুক্ত করছি এবং এখনই এখান থেকে যাচ্ছি।',
            },
            c_ee_harass_witness: {
              label: 'সাথে সাথে রুম থেকে বের হয়ে যাও, তারিখ লিখে রাখো এবং সাক্ষীসহ এইচআরে যাও',
              hint: 'নিজেকে নিরাপদ রাখো ও সঠিক পথে অভিযোগ করো',
              replyText:
                'এই আলোচনা এখানেই শেষ। অনুগ্রহ করে কাজের সব যোগাযোগ সম্পূর্ণ পেশাদার ও লিখিতভাবে রাখবেন।',
            },
          },
        },
      },
    },
    sc_ee_sick_fired: {
      title: 'জরুরি অসুস্থতা ও সিক লিভ নিয়ে চাপ',
      nodes: {
        n1: {
          speakerName: 'এইচআর প্রতিনিধি',
          speakerRole: 'হিউম্যান রিসোর্সেস',
          text: 'গুরুতর অসুস্থতা নিয়ে তুমি ডেস্কে বসে কষ্ট করছ, হাতে ডাক্তারের স্বাক্ষর করা প্রেসক্রিপশন যেখানে অবিলম্বে বেড রেস্টের নির্দেশ আছে। এইচআর পাশে এসে নিচু স্বরে সতর্ক করে: "ডেডলাইন সপ্তাহে তোমার মেডিক্যাল ছুটির আবেদনকে ম্যানেজমেন্ট অনিয়মিত উপস্থিতি হিসেবে চিহ্নিত করেছে।"',
          choices: {
            c_ee_sick_rest: {
              label: 'ডাক্তারের প্রেসক্রিপশন জমা দিয়ে প্রয়োজনীয় মেডিক্যাল বিশ্রাম নাও',
              hint: 'স্বাস্থ্যকে প্রাধান্য দাও (সিক্রেট এন্ডিং #৩২ ট্রিগার হতে পারে)',
              replyText:
                'আমি ডাক্তারের প্রেসক্রিপশন জমা দিয়েছি এবং নিয়ম মেনে জানিয়েছি। আমার স্বাস্থ্যই সবার আগে।',
            },
            c_ee_sick_stay: {
              label: 'ডাক্তারের নিষেধ সত্ত্বেও জোর করে ডেস্কে বসে কাজ চালিয়ে যাও',
              hint: 'হেলথ -১৮, বস ফেভার +৫',
              replyText:
                'আজকের জরুরি কাজটা শেষ করার চেষ্টা করছি, তবে এরপর আমার অবশ্যই সুস্থ হওয়ার জন্য বিশ্রাম প্রয়োজন।',
            },
          },
        },
      },
    },
    sc_ee_thanos_snap: {
      title: 'ইনফিনিটি সিনার্জি টাউন হল',
      nodes: {
        n1: {
          speakerName: 'চেয়ারম্যান',
          speakerRole: 'গ্লোবাল বোর্ড (গন্টলেট মোড)',
          text: 'হঠাৎ একটা জরুরি হলোগ্রাফিক বোর্ড কল ফ্লোরের সব মনিটর দখল করে নেয়! চেয়ারম্যান ছয়টা কেপিআই রত্ন বসানো ঝকঝকে সোনালি সিনার্জি গন্টলেট তুলে ধরেন: "হেডকাউন্ট নিয়ন্ত্রণের বাইরে চলে গেছে। সব কিউ৪ বাজেটের মতোই পারফেক্ট ব্যালেন্স দরকার। ৫ সেকেন্ডের মধ্যে আমি ৫০% পদবি ধুলোয় মিশিয়ে দিচ্ছি।"',
          choices: {
            c_ee_thanos_snap: {
              label: 'চেয়ারম্যানের সামনে তোমার পারফেক্টলি ব্যালেন্সড কেপিআই প্রেজেন্ট করো',
              hint: 'সিক্রেট এন্ডিং #৩৩ ট্রিগার করে',
              replyText:
                'স্যার, আমার স্প্রেডশিট তো একদম ব্যালেন্সড—অ্যাই, আমার কিবোর্ড ধুলো হয়ে উড়ে যাচ্ছে কেন?!',
            },
            c_ee_thanos_duck: {
              label: 'তুড়ি বাজানোর আগেই টেবিলের নিচে ঝাঁপ দিয়ে রাউটারের প্লাগ খুলে ফেলো',
              hint: 'স্যানিটি -১০, পলিটিক্স +১০, +৫০ এক্সপি',
              replyText:
                'তুড়ি বাজানোর আগেই জুম ডিসকানেক্ট হলে আমার চাকরি কিউ৪-এ বেঁচে যাবে!',
            },
          },
        },
      },
    },
  },
  banglish: {
    sc_ee_harassment: {
      title: 'Unacceptable Boundary Crossing',
      nodes: {
        n1: {
          speakerName: 'Senior Manager',
          speakerRole: 'Department Manager',
          text: 'Office hour shesh, puro floor pray faka. Tomar manager cabin-er dorja bondho kore opomanjonok personal kotha bolte thaken ar shorashori humki den: "Tomar confirmation ar next appraisal amar table diyei jabe. Chupchap thako ar cooperate koro."',
          choices: {
            c_ee_harass_stand: {
              label: 'Shob document koro, humki reject koro, ar formal report file koro',
              hint: 'Shokto position nao (Secret Ending #31 trigger hote pare)',
              replyText:
                'Ami kono dhoroner intimidation ba misconduct mene nebo na. Ami ei ghotona document korchi ar ekhoni ber hoye jachhi.',
            },
            c_ee_harass_witness: {
              label: 'Sathe sathe room theke ber hou, date note koro, ar witness niye HR-e jao',
              hint: 'Nijeke safe rakho & thikbhabe escalate koro',
              replyText:
                'Ei kotha ekhanei shesh. Daya kore kajer shob communication purely professional ar written rakhben.',
            },
          },
        },
      },
    },
    sc_ee_sick_fired: {
      title: 'Medical Emergency & Sick Leave Pressure',
      nodes: {
        n1: {
          speakerName: 'HR Representative',
          speakerRole: 'Human Resources',
          text: 'Tumi guru-toro oshusthota niye desk-e boshe koshto korcho, hate doctor-er signed prescription jekhane immediate bed rest lekha. HR pashe eshe aste kore warn korlo: "Deadline week-e tomar medical leave request-ke management unreliable attendance hishebe flag koreche."',
          choices: {
            c_ee_sick_rest: {
              label: 'Doctor-er prescription submit kore proyojoniyo medical rest nao',
              hint: 'Health-ke priority dao (Secret Ending #32 trigger hote pare)',
              replyText:
                'Ami doctor-er prescription joma diyechi ar proper notice process follow korechi. Amar shastho shobar age.',
            },
            c_ee_sick_stay: {
              label: 'Doctor-er warning thakar poreo jor kore desk-e boshe kaj koro',
              hint: 'Health -18, Boss Favor +5',
              replyText:
                'Ajker urgent deliverable shesh korar try korchi, tobe erpor amar oboshshoi recover korar jonno rest lagbe.',
            },
          },
        },
      },
    },
    sc_ee_thanos_snap: {
      title: 'The Infinity Synergy Town Hall',
      nodes: {
        n1: {
          speakerName: 'The Chairman',
          speakerRole: 'Global Board (Gauntlet Mode)',
          text: 'Hothat ekta emergency holographic board call floor-er shob monitor hijack kore nilo! Chairman 6-ta KPI gem boshano chokchoke Golden Synergy Gauntlet tule dhorlen: "Headcount control-er baire chole geche. Perfectly balanced, jemon shob Q4 budget howa uchit. 5 second-er moddhe 50% designation dhulo kore dichhi."',
          choices: {
            c_ee_thanos_snap: {
              label: 'Chairman-er samne tomar perfectly balanced KPI present koro',
              hint: 'Secret Ending #33 trigger korbe',
              replyText:
                'Sir, amar spreadsheet toh ekdom balanced—wait, amar keyboard dhulo hoye ure jachhe keno?!',
            },
            c_ee_thanos_duck: {
              label: 'Snap korar agei table-er niche dive diye router-er plug khule felo',
              hint: 'Sanity -10, Politics +10, +50 XP',
              replyText:
                'Snap korar agei Zoom drop korle amar headcount Q4-e beche jabe!',
            },
          },
        },
      },
    },
  },
};
