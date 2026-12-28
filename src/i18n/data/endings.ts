import type { EndingTranslation } from '../types';
import type { EndingId } from '../../types/game';

export const ENDING_TRANSLATIONS: Record<
  'bn' | 'banglish',
  Record<EndingId, EndingTranslation>
> = {
  bn: {
    ending_1: {
      title: 'ঢাকার জ্যাম ও বায়োমেট্রিক পাঞ্চ',
      subtitle: 'সকাল ৯:০৪-এ বিজয় সরণি, ৯:০৫-এ শো-কজ',
      description:
        'সকাল ৭:১৫-এ মিরপুর থেকে বের হয়ে ফার্মগেটে দেড় ঘণ্টার জ্যাম ঠেলে ৬ তলা সিঁড়ি দৌড়ে উঠলে—অথচ সকাল ৯:০৩-এ ঘামে ভেজা বুড়ো আঙুল বায়োমেট্রিক মেশিন নিল না। কামরুল স্যার একে বললেন "ওনারশিপের অভাব", আর লাঞ্চের আগেই এইচআর তোমার টার্মিনেশন প্রসেস করে ফেলল।',
      survivalTip:
        '৩ ঘণ্টা আগে বের হও, রফিক মামাকে আগেই টিপস দিয়ে রাখো, অথবা ফিঙ্গারপ্রিন্ট স্ক্যানারের জন্য পকেটে শুকনো টিস্যু রাখো।',
      facedCharacter: 'কামরুল স্যার',
    },
    ending_2: {
      title: 'রাত ১১:৩০-এর হোয়াটসঅ্যাপ "আর্জেন্ট ডেক" বার্নআউট',
      subtitle: '"ভাই, মাত্র ২টা স্লাইড, সকাল ৮টায় ক্লায়েন্ট কল"',
      description:
        'রাত ১১:৪২-এ ঠান্ডা ভুনা খিচুড়ি খাওয়ার সময় ১৪তম "Pls do the needful asap" হোয়াটসঅ্যাপ মেসেজ আসার পর তোমার শেষ নিউরনটাও ছিঁড়ে গেল। সাবজেক্টে "Peace out" লিখে এক লাইনের রিজাইগনেশন মেইল পাঠিয়ে অফিস গ্রুপ ব্লক করে দিলে।',
      survivalTip:
        'রিড রিসিট বন্ধ না করে রাত ৯টার পর কখনো হোয়াটসঅ্যাপ খুলো না।',
      facedCharacter: 'কামরুল স্যার',
    },
    ending_3: {
      title: '"ভাইয়া / স্যার" ইগো ক্ল্যাশ',
      subtitle: 'এমডির সামনে এক ভিপিকে "ভাইয়া" ডেকে ফেললে',
      description:
        'বাংলাদেশের কর্পোরেট কালচারে সম্বোধন মানেই মাইনফিল্ড। বোর্ডরুম টাউনহলে ভুল করে কামরুল স্যারকে "কামরুল ভাইয়া" বলে ফেললে। পুরো ঘর পিনপতন নীরব, এসি যেন ১০ ডিগ্রি বেশি ঠান্ডা হয়ে গেল, আর বিকেল ৪টার মধ্যে নুসরাত আপা তোমার হাতে টার্মিনেশন লেটার ধরিয়ে দিলেন।',
      survivalTip:
        'সন্দেহ হলেই তোমার দুই গ্রেড ওপরের সবাই "স্যার" বা "আপা"—ভুলেও "ভাইয়া" না।',
      facedCharacter: 'কামরুল স্যার',
    },
    ending_4: {
      title: 'টং-এর দোকান ও অফিস পলিটিক্সের বলির পাঁঠা',
      subtitle: 'চায়ের দোকানের কথা কখনো চায়ের দোকানে থাকে না',
      description:
        'নিচের টং-এ ১০ টাকার দুধ চা আর বেনসন হাতে ম্যানেজমেন্টের ওপর ক্ষোভ ঝাড়ছিলে। দুর্ভাগ্যবশত সাজিদ ভাইয়ার কাজিনের বন্ধু ঠিক তোমার পেছনেই দাঁড়িয়ে ছিল। পরদিন সকালেই কিউ৩-এর মিসড কেপিআই-এর আনুষ্ঠানিক বলির পাঁঠা বানানো হলো তোমাকে।',
      survivalTip:
        'টং-এর দোকানে শুধু কোম্পানির প্রশংসা করো অথবা ক্রিকেট নিয়ে কথা বলো।',
      facedCharacter: 'সাজিদ ভাইয়া',
    },
    ending_5: {
      title: '৩% ইনক্রিমেন্ট ও ঈদ বোনাসের মরীচিকা',
      subtitle: 'মুদ্রাস্ফীতি: ১০%। অ্যাপ্রাইজাল: "বাজার খারাপ, ভাই।"',
      description:
        'সারা বছর সপ্তাহে ৬০ ঘণ্টা খাটার পর এইচআর হাতে ধরিয়ে দিল ৯৫০ টাকা ইনক্রিমেন্টের চিঠি, আর জানাল ঈদ বোনাস "পারফরম্যান্সের সাথে অ্যাডজাস্ট" করা হবে। ঢাকার বাসা ভাড়া দেওয়ার পর মানিব্যাগ শূন্য, তুমি ফ্রিল্যান্সিং করতে বেরিয়ে পড়লে।',
      survivalTip:
        'অ্যাপ্রাইজাল সিজনের আগেই সাইড-হাসল অথবা ইমার্জেন্সি বিকাশ ব্যালেন্স জমিয়ে রাখো।',
      facedCharacter: 'নুসরাত আপা',
    },
    ending_6: {
      title: 'ছোটু সিনড্রোম / ব্যক্তিগত ফরমায়েশে না বলা',
      subtitle: '"আমার বাসার ওয়াই-ফাই বিলটা দিয়ে আসো তো"',
      description:
        'তুমি ভদ্রভাবে কামরুল স্যারকে মনে করিয়ে দিলে যে ওনার মেয়ের স্কুলের অ্যাডমিশন ফর্ম আনা আর ডেসকো বিল দেওয়া তোমার জেডিতে নেই। উনি পাঁচ সেকেন্ড তাকিয়ে থেকে বললেন, "অ্যাটিটিউড প্রবলেম।" এইচআর সাথে সাথেই একমত হলো।',
      survivalTip:
        'ব্যক্তিগত ফরমায়েশ স্মার্টলি রফিক মামাকে পাস করে দাও, নাহলে হাসিমুখে রিকশা ভাড়া বিল করে দাও।',
      facedCharacter: 'কামরুল স্যার',
    },
    ending_7: {
      title: 'নো-লিভ কালচার ও ডেঙ্গু মেডিক্যাল প্রুফ',
      subtitle: '"প্লাটিলেট ৪৫,০০০? তবুও কি জুমে জয়েন করতে পারবে?"',
      description:
        '১০৩ ডিগ্রি জ্বর আর ডেঙ্গু এনএস১ পজিটিভ রিপোর্ট নিয়ে হাসপাতালের বেডে শুয়ে আছ, এমন সময় নুসরাত আপা ২ দিনের সিক লিভ অ্যাপ্রুভ করতে স্যালাইন হাতে লাইভ সেলফি চাইলেন। তুমি হাসপাতালের ব্যান্ড ছিঁড়ে রিজাইগনেশন লিখে বেঁচে থাকাকেই বেছে নিলে।',
      survivalTip:
        'স্যানিটি শূন্যের ওপরে রাখো এবং সত্যিকারের অসুস্থতার জন্য কখনো ক্ষমা চেয়ো না।',
      facedCharacter: 'নুসরাত আপা',
    },
    ending_8: {
      title: 'ক্রেডিট-চুরি প্রেজেন্টেশন পিআইপি',
      subtitle: 'স্লাইড তোমার, গলা সাজিদ ভাইয়ার, আর পিআইপি তোমার কপালে',
      description:
        'রাত ৩টা পর্যন্ত জেগে ৪০ স্লাইডের স্ট্র্যাটেজি ডেক বানালে। সাজিদ ভাইয়া কভার থেকে তোমার নাম মুছে এমডির সামনে প্রেজেন্ট করে হাততালি কুড়ালেন—তারপর কামরুল স্যারকে বললেন তোমার "র ডেটায় ফরম্যাটিং এরর ছিল"। ৩০ দিনের পিআইপি-তে স্বাগতম।',
      survivalTip:
        'প্রতিটা ড্রাফটে বসকে সিসি রাখো আর মিটিংয়ের ৫ মিনিট আগ পর্যন্ত ডেকে ওয়াটারমার্ক দিয়ে রাখো।',
      facedCharacter: 'সাজিদ ভাইয়া',
    },
    ending_9: {
      title: 'বর্ষা / হরতালে বাধ্যতামূলক অফিস ও অ্যাবসকন্ডিং',
      subtitle: 'ধানমন্ডিতে কোমরসমান পানি কোনো গ্রহণযোগ্য অজুহাত নয়',
      description:
        'মিরপুরে হাঁটুসমান জলাবদ্ধতা আর হঠাৎ অবরোধে রাস্তায় একটাও সিএনজি নেই দেখে তুমি ওয়ার্ক ফ্রম হোম চাইলে। ম্যানেজমেন্ট ঘোষণা করল "ডব্লিউএফএইচ সাসপেন্ডেড", আর দুই দিন পরই তোমাকে অ্যাবসকন্ডিং মার্ক করে দিল।',
      survivalTip:
        'নৌকা নাও, পাঠাও বাইক বিল করো, অথবা গুলশানের কাছাকাছি কোনো কলিগের বাসায় থেকে যাও।',
      facedCharacter: 'ঢাকার যাতায়াত',
    },
    ending_10: {
      title: 'নোটিশ পিরিয়ড ও এনওসি জিম্মি নাটক',
      subtitle: '৯০ দিনের নোটিশ পিরিয়ড বনাম নতুন অফার লেটার',
      description:
        'অবশেষে গুলশানের এক এমএনসিতে ভালো অফার পেলে, কিন্তু নুসরাত আপা ৯০ দিনের নোটিশ ক্লজ দেখিয়ে জানিয়ে দিলেন—তিনজন ইন্টার্নকে ট্রেইন না করলে আর শেষ মাসের বেতন না ছাড়লে রিলিজ লেটার ও এনওসি দেবেন না। তবুও তুমি বেরিয়ে এলে—অবশেষে মুক্তি।',
      survivalTip:
        'হাতে এনওসি আর এক্সপেরিয়েন্স লেটার না পাওয়া পর্যন্ত নতুন কোম্পানির নাম ভুলেও বলো না।',
      facedCharacter: 'নুসরাত আপা',
    },
    ending_11: {
      title: 'কালচার মিসম্যাচ — জোর করে বিদায়',
      subtitle: '"কালচার অ্যালাইনমেন্ট" নিয়ে এইচআর ও লিডারশিপের সাথে সরাসরি সংঘাত',
      description:
        'একটা পিকনিক মিস করলে বড়জোর এইচআরের খোঁচা খেতে হতো—কিন্তু জোরজবরদস্তির "টিম-স্পিরিট" নাটক নিয়ে তুমি সরাসরি নুসরাত আপা আর কামরুল স্যারের মুখোমুখি হয়ে গেলে। লিডারশিপ তোমাকে "কালচার মিসম্যাচ" তকমা দিয়ে বিদায় করে দিল।',
      survivalTip:
        'কর্পোরেট কালচারের বক্তৃতায় ভদ্রভাবে মাথা নাড়ো—লড়াই জমিয়ে রাখো আসল বেতন আর ছুটির জন্য।',
      facedCharacter: 'নুসরাত আপা ও কামরুল স্যার',
    },
    ending_12: {
      title: '"ভুল হোয়াটসঅ্যাপ গ্রুপ" বিপর্যয়',
      subtitle: 'পাঠানোর কথা "টং বয়েজ"-এ, চলে গেল "অফিশিয়াল ম্যানেজমেন্ট গ্রুপ"-এ',
      description:
        'কামরুল স্যারের টাই আর সাজিদ ভাইয়ার পাওয়ারপয়েন্ট স্কিল নিয়ে হাসির স্টিকারসহ ঝাঁঝালো বাংলিশ র‍্যান্ট লিখে বন্ধুদের গ্রুপের বদলে অফিশিয়াল কোম্পানি গ্রুপে সেন্ড করে দিলে। জিপি নেট বাফার করায় "Delete for Everyone" কাজ করল না। ৭ মিনিটেই টার্মিনেটেড।',
      survivalTip:
        'দুটো আলাদা হোয়াটসঅ্যাপ থিম ব্যবহার করো, অথবা কোনো চ্যাট অ্যাপেই বসের নাম টাইপ করো না।',
      facedCharacter: 'কামরুল স্যার',
    },
    ending_13: {
      title: '"১৬ ডিগ্রি এসি ও ড্রেস কোড পুলিশ" সংঘাত',
      subtitle: 'গুলশানে হুডি পরা মানেই "কর্পোরেট ডেকোরামের অভাব"',
      description:
        'অফিসের এসি কোল্ড স্টোরেজের মতো ১৬ ডিগ্রিতে চলছিল, তাই শার্টের ওপর একটা পরিষ্কার ডার্ক হুডি পরেছিলে। নুসরাত আপা ২০১৪ সালের ড্রেস কোড ম্যানুয়াল বের করলেন, কামরুল স্যার বললেন তোমাকে "আনপ্রফেশনাল" লাগছে, আর চা বিরতির আগেই তোমাকে দরজা দেখিয়ে দেওয়া হলো।',
      survivalTip:
        'এসির ঠান্ডা থেকে বাঁচতে চেয়ারের পেছনে সবসময় একটা ফর্মাল ব্লেজার ঝুলিয়ে রাখো।',
      facedCharacter: 'নুসরাত আপা',
    },
    ending_14: {
      title: '"সিসিটিভি ব্রেক-টাইম অডিট"',
      subtitle: 'টং-এ ১৪ মিনিট = এইচআরে ৪০ মিনিটের জেরা',
      description:
        'এইচআর লবির লিফটের সিসিটিভি ফুটেজ বের করে টাইমস্ট্যাম্পসহ স্প্রেডশিট পাঠাল: "চা বিরতি: ১১:১২ থেকে ১১:২৬ (৪ মিনিট বেশি)।" কারখানার মেশিনের মতো প্রতি মিনিট গোনা হচ্ছে বুঝে তুমি নুসরাত আপার টেবিলে আইডি কার্ড রেখে বেরিয়ে এলে।',
      survivalTip:
        'সিসিটিভি ক্যামেরার সামনে দিয়ে যাওয়ার সময় হাতে একটা নোটপ্যাড রাখো, যেন দেখে মনে হয় "আর্জেন্ট ক্লায়েন্ট কল"।',
      facedCharacter: 'নুসরাত আপা',
    },
    ending_15: {
      title: '"এমডির ভাইপো (স্বজনপ্রীতি)" রিপ্লেসমেন্ট',
      subtitle: 'নর্থ সাউথ থেকে আসা নিজের রিপ্লেসমেন্টকে নিজেই ট্রেইন করলে',
      description:
        'কামরুল স্যার তোমাকে দুই সপ্তাহ ধরে সদ্য পাস করা এমডির ভাগ্নেকে "মেন্টর" করতে বললেন। ১৫তম দিনে এইচআর একে "রোল রিডান্ড্যান্সি রিস্ট্রাকচারিং" বলে তোমার ডেস্ক আর কেপিআই সোজা ভাইপোর হাতে তুলে দিয়ে তোমাকে শুভকামনা জানাল।',
      survivalTip:
        '"ভিজিটিং ট্রেইনি"-র জন্য নিজের সিক্রেট এক্সেল ম্যাক্রোর ১০০% ডকুমেন্টেশন কখনো লিখে দিও না।',
      facedCharacter: 'এমডি সাহেব',
    },
    ending_16: {
      title: '"লোডশেডিং ও হটস্পট দোষারোপ"',
      subtitle: 'মোহাম্মদপুরে ডেসকো আউটেজ তোমার ব্যক্তিগত ব্যর্থতা',
      description:
        'সন্ধ্যায় ৩ ঘণ্টার লোডশেডিং আর ব্রডব্যান্ড ফাইবার কাটা পড়ায় বিদেশি ক্লায়েন্টের লাইভ ডেমোর মাঝপথে মোবাইল হটস্পট ড্রপ করল। কামরুল স্যার চিৎকার করে বললেন, "সিরিয়াস প্রফেশনাল হলে ডুয়াল-আইএসপি আর আইপিএস ব্যাকআপ রাখো না কেন?"—অতঃপর "রিলায়েবিলিটি ইস্যু"-তে চাকরি শেষ।',
      survivalTip:
        '২০,০০০ এমএএইচ পাওয়ার ব্যাংক আর ইমার্জেন্সি ডেটা প্যাকসহ দুটো সিম সবসময় রেডি রাখো।',
      facedCharacter: 'কামরুল স্যার',
    },
    ending_17: {
      title: '"ডব্লিউএফএইচ ওয়েবক্যাম নজরদারি" বার্নআউট',
      subtitle: '"ওয়ার্ক ফ্রম হোম"-এ টানা ৮ ঘণ্টা লাইভ জুম ক্যামেরা বাধ্যতামূলক',
      description:
        'ম্যানেজমেন্ট অবশেষে ডব্লিউএফএইচ দিল—শর্ত হলো সকাল ৯টা থেকে সন্ধ্যা ৬টা পর্যন্ত আনমিউট মাইক আর ওয়েবক্যাম মুখের দিকে তাক করে জুম কলে থাকতে হবে। ৩ মিনিটের ওয়াশরুম ব্রেকের জন্য বকা খাওয়ার পর তুমি ল্যাপটপ চিরতরে বন্ধ করে দিলে।',
      survivalTip:
        'ডব্লিউএফএইচ-এ যদি লাইভ সিসিটিভি লাগে, তার চেয়ে অফিসে গিয়ে ফ্রি এসি খাওয়াই ভালো।',
      facedCharacter: 'সাজিদ ভাইয়া',
    },
    ending_18: {
      title: '"বাধ্যতামূলক অফিস চাঁদা" ড্রেইন',
      subtitle: 'এমডির জন্মদিন, বসের অ্যানিভার্সারি, এইচআর ফেয়ারওয়েল, ইফতার পার্টি...',
      description:
        'প্রতি সপ্তাহেই নুসরাত আপার কাছ থেকে নতুন "স্বেচ্ছায়" ১,৫০০ টাকার বিকাশ চাঁদা ট্র্যাকার আসত। বসের বিবাহবার্ষিকী, সাজিদ ভাইয়ার বেবি শাওয়ার আর ৩টা ফেয়ারওয়েল কেকের পেছনে অর্ধেক বেতন উড়ে গেল। বিকাশ ব্যালেন্স বাঁচাতে শেষমেশ রিজাইন দিলে।',
      survivalTip:
        'মূল সঞ্চয় আলাদা ব্যাংক অ্যাকাউন্টে রাখো আর চাঁদা চাইলে বলো "বিকাশ লিমিট শেষ"।',
      facedCharacter: 'নুসরাত আপা',
    },
    ending_19: {
      title: '"গতকালই কথা দিয়ে দিয়েছি" ক্লায়েন্ট লঞ্চ ক্র্যাশ',
      subtitle: 'সেলস টিম ৩ মাসের ফিচার ২ দিনের ডেডলাইনে বিক্রি করে এসেছে',
      description:
        'সাজিদ ভাইয়া তোমাকে না জানিয়েই বুধবার বিকেল ৫টায় জানালেন শুক্রবারে ক্লায়েন্টকে ফুল পোর্টাল লঞ্চের কথা দেওয়া আছে। এমডির সামনে আনটেস্টেড ডেমো লাইভ ক্র্যাশ করলে সাজিদ তোমার দিকে আঙুল তুলে বললেন, "টেকনিক্যাল টিমের এক্সিকিউশন ইস্যু।" দায় পড়ল তোমার ঘাড়ে।',
      survivalTip:
        'এক লাইন কাজ ধরার আগেই অসম্ভব ডেডলাইনের সব ঝুঁকি মেইলে লিখিত জানিয়ে রাখো।',
      facedCharacter: 'সাজিদ ভাইয়া',
    },
    ending_20: {
      title: '"অনন্ত প্রবেশন এক্সটেনশন" লুপ',
      subtitle: '৩ মাসের প্রবেশন পিরিয়ডের ১৫তম মাস',
      description:
        'অফার লেটারে ৩ মাস পর কনফার্মেশন ও স্যালারি রিভিউর কথা ছিল। অথচ প্রতি কোয়ার্টারে নুসরাত আপা হেসে বলতেন, "ম্যানেজমেন্ট তোমার লিডারশিপ ম্যাচুরিটি আরও ৩ মাস দেখতে চায়।" ৫ম বারের প্রবেশন এক্সটেনশনে তুমি অবশেষে হেঁটে বেরিয়ে এলে।',
      survivalTip:
        '৬ মাসের মধ্যে কনফার্মেশন না হলে সাথে সাথে অন্য জায়গায় ইন্টারভিউ দেওয়া শুরু করো।',
      facedCharacter: 'নুসরাত আপা',
    },
    ending_21: {
      title: '"ঈদের টিকিট ও ছুটি বাতিল" ফাঁদ',
      subtitle: '৩ সপ্তাহ আগে সহজ-এ বাসের টিকিট কেটেছ; চাঁদরাতে এইচআর ছুটি বাতিল করল',
      description:
        'সকাল ৬টায় অনলাইনে লাইন ধরে ঈদে বগুড়া যাওয়ার হানিফ এন্টারপ্রাইজের এসি টিকিট কেটেছিলে। যাত্রার আগের রাতে নুসরাত আপার মেসেজ: "আর্জেন্ট ক্লায়েন্ট অডিট—সব ঈদের ছুটি বাতিল।" কামরুল স্যারের স্প্রেডশিটের চেয়ে আম্মার বিরিয়ানি বেছে নিয়ে সাথে সাথে রিজাইন দিলে।',
      survivalTip:
        'নন-রিফান্ডেবল বাস বা ট্রেনের টিকিট কাটার আগে এইচআরের সিলসহ কাগজে ঈদের ছুটি সই করিয়ে নাও।',
      facedCharacter: 'নুসরাত আপা',
    },
    ending_22: {
      title: '"সারপ্রাইজ ক্লায়েন্ট ফ্লোর ইনস্পেকশন"',
      subtitle: 'ডেস্কে একটা খালি প্লাস্টিকের চায়ের কাপ নষ্ট করল "ব্র্যান্ড ইমেজ"',
      description:
        'এক ইউরোপীয় বায়ার না জানিয়েই ৫ম তলায় চলে এলেন। দুর্ভাগ্যক্রমে তোমার কিবোর্ডের পাশেই রফিক মামার আধা-খাওয়া দুধ চায়ের কাপ আর দুমড়ানো সিঙ্গারার কাগজ পড়ে ছিল। কামরুল স্যার "স্লপি হাউসকিপিং"-এর দোষ দিয়ে তোমার কন্ট্রাক্ট বাতিল করলেন।',
      survivalTip:
        '০.৫ সেকেন্ডে নাশতা আর চায়ের কাপ লুকানোর জন্য ডেস্কে সবসময় একটা পরিষ্কার ফাইল ফোল্ডার রাখো।',
      facedCharacter: 'ক্লায়েন্ট / অডিটর',
    },
    ending_23: {
      title: '"শেয়ার্ড এক্সেল #REF! বলির পাঁঠা"',
      subtitle: 'ট্যাব ডিলিট করলেন সাজিদ ভাইয়া; "Last Modified"-এ নাম উঠল তোমার',
      description:
        'কেউ একজন শেয়ার্ড মাস্টার শিটের কিউ৪ রেভিনিউ ফর্মুলা মুছে ৪০০ সেলকে `#REF!` বানিয়ে দিয়েছে। ২ মিনিট পর তুমি একটা সংখ্যা দেখতে ফাইলটা খোলায় এক্সেলে Last Modified-এ তোমার নাম দেখাল। কামরুল স্যার ভার্সন হিস্ট্রির কোনো কথাই শুনতে চাইলেন না।',
      survivalTip:
        'টাইমস্ট্যাম্পসহ লোকাল ব্যাকআপ সেভ না করে কখনো কোম্পানির শেয়ার্ড এক্সেল শিট খুলো না।',
      facedCharacter: 'সাজিদ ভাইয়া',
    },
    ending_24: {
      title: '"ভিআইপি প্রটোকল ৪ ঘণ্টার ঢাকা জ্যাম"',
      subtitle: 'বনানী জ্যামে ০% ব্যাটারি আর ফোনে কামরুল স্যারের চিৎকার',
      description:
        'ভিআইপি মুভমেন্টে এয়ারপোর্ট রোড টানা ৪ ঘণ্টা অচল। কাকলীতে দমবন্ধ করা লোকাল বাসে ২% ব্যাটারি নিয়ে বসে আছ, আর ফোনে কামরুল স্যার চিৎকার করছেন "গুলশান ভেন্যুতে এখনো পৌঁছাওনি কেন?"—তুমি শান্তভাবে রিজাইগনেশন মেসেজ পাঠিয়ে বাস থেকে নেমে হেঁটে বাড়ি চললে।',
      survivalTip:
        'শহরের এক প্রান্ত থেকে অন্য প্রান্তে ক্লায়েন্টের কাজে রাজি হওয়ার আগে ঢাকার ট্রাফিক অ্যালার্ট গ্রুপ চেক করে নাও।',
      facedCharacter: 'ঢাকার যাতায়াত',
    },
    ending_25: {
      title: '"লিংকডইন \'Open To Work\' চুগলি"',
      subtitle: '১২ মিনিটেই এইচআরের ফেক অ্যাকাউন্টে ধরা পড়ল তোমার সবুজ ব্যানার',
      description:
        'তুমি ভেবেছিলে গোপনে লিংকডইনে "Open to Work (Recruiters Only)" অন করেছ। কিন্তু নুসরাত আপার কাজিন এক রিক্রুটমেন্ট এজেন্সিতে কাজ করে—স্ক্রিনশট তুলে সোজা কামরুল স্যারকে ফরোয়ার্ড করল। লাঞ্চের আগেই "আনুগত্যের অভাব"-এর দায়ে এইচআরে ডাক পড়ল।',
      survivalTip:
        'ঢাকার কর্পোরেটে চাকরিরত অবস্থায় কখনো পাবলিক সবুজ #OpenToWork ফ্রেম ব্যবহার করো না।',
      facedCharacter: 'নুসরাত আপা',
    },
    ending_26: {
      title: 'ইন্টারভিউ পাস করতে পারোনি',
      subtitle: 'বায়োমেট্রিক থাম্ব স্ক্যানের আগেই রিজেক্টেড',
      description:
        'লেভেল ০-র ঢাকার জব ইন্টারভিউতে তুমি ন্যায্য বেতন, ঠিক ৯টা-৫টা অফিস বা ওয়ার্ক-লাইফ ব্যালেন্সের কথা তুলে ফেললে। নুসরাত আপা ভদ্র হাসি দিয়ে তোমার সিভি ফোল্ডার বন্ধ করলেন, কামরুল স্যার নোট নেওয়া থামালেন, আর সিকিউরিটি গার্ড তোমাকে লিফট পর্যন্ত এগিয়ে দিল।',
      survivalTip:
        'ঢাকার কর্পোরেট ইন্টারভিউতে অফার লেটার হাতে না পাওয়া পর্যন্ত "উই আর আ ফ্যামিলি" আর "ফ্লেক্সিবল আওয়ার্স"-এ উৎসাহ নিয়ে মাথা নাড়ো।',
      facedCharacter: 'ইন্টারভিউ প্যানেল',
    },
    ending_27: {
      title: 'তিন স্ট্রাইকে আউট',
      subtitle: 'টানা ৩ বার প্রমোশন ফেল — ৪র্থ অ্যাপ্রাইজালে টার্মিনেটেড',
      description:
        'টানা তিনবার অ্যাপ্রাইজাল রিজেক্ট হওয়ার পর এইচআরের ধৈর্য্যের বাঁধ ভেঙে গেল। চতুর্থবার প্রমোশনের চেষ্টা করতেই কামরুল স্যার তোমার ফাইলে "জিরো গ্রোথ পটেনশিয়াল" সিল মেরে দিলেন, আর নুসরাত আপা হাতে ধরিয়ে দিলেন একমুখী এক্সিট ক্লিয়ারেন্স।',
      survivalTip:
        'প্রমোশন চেষ্টা করার আগে স্যানিটি, পলিটিক্স আর বস ফেভার বাড়াও—অথবা আরও অফিস ডায়েরি এন্ট্রি আনলক করো।',
      facedCharacter: 'কামরুল স্যার',
    },
    ending_28: {
      title: 'ইন্টার্ন পদ থেকেই ছাঁটাই',
      subtitle: '৮,০০০ টাকার ইন্টার্ন ডেস্কেও টিকতে পারলে না',
      description:
        'ইন্টার্ন থেকে কন্ট্রাকচুয়াল হওয়ার প্রথম প্রমোশন চেষ্টাতেই ফেল করলে। কামরুল স্যার ঘোষণা করলেন তোমার মধ্যে "কর্পোরেট হাসলের ক্ষুধা নেই", আর ম্যানেজমেন্ট তোমার ইন্টার্নশিপ আর রিনিউ না করার সিদ্ধান্ত নিল।',
      survivalTip:
        'প্রথম প্রমোশনের চেষ্টা করার আগে ডেস্ক টাস্ক আর সিনিয়রদের সাথে কথা বলে প্রমোশন চান্স ৬০%-এর ওপরে তোলো।',
      facedCharacter: 'কামরুল স্যার',
    },
    ending_29: {
      title: 'দায়িত্বে অবহেলা (টাস্ক বোমা)',
      subtitle: 'সিনিয়রের আর্জেন্ট !! টাস্ক এড়িয়ে গিয়েছিলে যতক্ষণ না সেটা বিস্ফোরিত হলো',
      description:
        'তুমি অন্য কাজে ব্যস্ত ছিলে, আর এদিকে এক সিনিয়রের ডেস্ক হলুদ থেকে লাল হয়ে শেষে টিক-টিক করা বোমায় পরিণত হলো। ডেডলাইন বোমাটা ফ্লোরজুড়ে বিস্ফোরিত হতেই কামরুল স্যার গুরুতর অবহেলার দায়ে তোমাকে সাথে সাথে ছাঁটাই করলেন।',
      survivalTip:
        'হলুদ ! বা লাল !! অ্যালার্ট দেখালেই বোমা হওয়ার আগেই সেই ডেস্কে ক্লিক করো।',
      facedCharacter: 'সিনিয়র টিম',
    },
    ending_30: {
      title: 'পার্ট-টাইম জবে ধরা (কোম্পানি পলিসি ভঙ্গ)',
      subtitle: 'অতিরিক্ত সাইড হাসল ও অফিস সময়ে মুনলাইটিং',
      description:
        'ঢাকার মুদ্রাস্ফীতির সাথে লড়তে গিয়ে একের পর এক পার্ট-টাইম কাজ নিচ্ছিলে। দুর্ভাগ্যবশত তোমার ক্লান্ত চোখ, আইটির ওয়াই-ফাই লগ আর ফাঁস হওয়া এক সাইড-ক্লায়েন্টের ইনভয়েস এইচআরের নজরে পড়ে—কঠোর নো-মুনলাইটিং পলিসি ভঙ্গের দায়ে নুসরাত আপা সাথে সাথে তোমাকে টার্মিনেট করলেন।',
      survivalTip:
        'বেশি বেশি পার্ট-টাইম জব স্প্যাম করো না—প্রতিটা সাইড হাসল কোম্পানি পলিসিতে ধরা পড়ার ঝুঁকি বাড়ায়।',
      facedCharacter: 'নুসরাত আপা',
    },
    ending_31: {
      title: 'ম্যানেজারের হাতে হয়রানি',
      subtitle: 'অপমান, ভয়ভীতি বা নীরবতা সহ্য করার মতো কোনো বেতনই যথেষ্ট নয়।',
      description:
        'শুরুটা হয়েছিল লেট শিফটে অবমাননাকর মন্তব্য দিয়ে, এরপর অফিস সময়ের বাইরে অযাচিত মেসেজ এবং প্রচ্ছন্ন হুমকি যে তোমার বার্ষিক অ্যাপ্রাইজাল তোমার নীরবতার ওপর নির্ভর করছে। আয় এনে দেওয়া এক ম্যানেজারকে বাঁচাতে যখন সিনিয়র লিডারশিপ পুরো বিষয়টা এড়িয়ে গেল, তখন তুমি প্রতিটি স্ক্রিনশট ও মেসেজ সংরক্ষণ করে নিজের মর্যাদা রক্ষায় নিজের শর্তেই সরে দাঁড়ালে।',
      survivalTip:
        'তারিখ ও স্ক্রিনশটসহ প্রতিটি ঘটনা নথিভুক্ত করো, বিশ্বস্ত সহকর্মী বা প্রিয়জনকে জানাও, এবং মনে রাখো: কর্মক্ষেত্রে হয়রানি কখনোই কর্মীর দোষ নয়। অনিরাপদ পরিবেশ ছেড়ে আসা আত্মসম্মানেরই পরিচয়।',
      facedCharacter: 'সিনিয়র ম্যানেজমেন্ট',
      easterEggHint: 'সিক্রেট: অফিস সময়ের পর সীমানা লঙ্ঘনের মুখোমুখি হওয়া',
    },
    ending_32: {
      title: 'অসুস্থ হওয়ার কারণে ছাঁটাই',
      subtitle: 'সত্যিকারের মেডিক্যাল ইমার্জেন্সি থেকে সেরে ওঠার সময়ই টার্মিনেটেড।',
      description:
        'সপ্তাহের পর সপ্তাহ ক্লান্তিকর ওভারটাইমের পর তোমার শরীর অবশেষে ভেঙে পড়ল। আগেই টিমকে জানানো এবং পূর্ণ বিশ্রামের পরামর্শসহ ডাক্তারের বৈধ প্রেসক্রিপশন জমা দেওয়া সত্ত্বেও ম্যানেজমেন্ট তোমার অসুস্থতাকে "অনিয়মিত উপস্থিতি" বলে উড়িয়ে দিল এবং সুস্থ হয়ে ডেস্কে ফেরার আগেই টার্মিনেশন নোটিশ ধরিয়ে দিল।',
      survivalTip:
        'কোনো কোম্পানিই তোমার স্বাস্থ্যের মালিক নয়। মেডিক্যাল ছুটির আবেদন ও অনুমোদনের লিখিত রেকর্ড রাখো, শ্রম আইন জানো এবং সুস্থতাকে অগ্রাধিকার দাও—চাকরি আবার পাওয়া যায়, শরীর নয়।',
      facedCharacter: 'এইচআর ও ম্যানেজমেন্ট',
      easterEggHint: 'সিক্রেট: বিপজ্জনকভাবে কম হেলথ নিয়েও কাজ চালিয়ে যাওয়া',
    },
    ending_33: {
      title: 'থ্যানোস স্ন্যাপড: পদবি ধুলিসাৎ',
      subtitle: '"স্যার, আমার ভালো লাগছে না..." — অর্গ চার্টের ৫০% এক নিমেষে গায়েব।',
      description:
        'জরুরি গ্লোবাল টাউন হলের মাঝপথে চেয়ারম্যান হাতে পরে নিলেন ছয়টি কেপিআই রত্ন খচিত ঝকঝকে সোনালি সিনার্জি গন্টলেট। "পারফেক্টলি ব্যালেন্সড, যেমনটা সব কোয়ার্টারলি বাজেট হওয়া উচিত," ফিসফিস করে বলেই দিলেন এক তুড়ি। অফিসের অর্ধেক চেয়ার, তোমার অফিসের মগ, ল্যাপটপ আর তোমার পুরো পদবি সোনালি মহাজাগতিক ধুলোয় মিলিয়ে গেল।',
      survivalTip:
        'মহাজাগতিক রিস্ট্রাকচারিংও র‍্যান্ডমলি ৫০% হেডকাউন্টে আঘাত হানে—রেজিস্ট্যান্স লগ হাই রাখো আর সিভিটা পৃথিবীর বাইরে ব্যাকআপ করে রাখো।',
      facedCharacter: 'চেয়ারম্যান (গন্টলেট মোড)',
      easterEggHint: 'সিক্রেট: পজিশন ব্যাজে ছয়টি পাথর, অথবা ৫০% ব্যালেন্স',
    },
  },
  banglish: {
    ending_1: {
      title: 'Dhaka Traffic & Biometric Punch',
      subtitle: '9:04 AM-e Bijoy Sarani, 9:05 AM-e Show-Cause',
      description:
        'Shokal 7:15-e Mirpur theke ber hoye Farmgate-e 90 minute-er jam thele 6 tola shiri dour diye uthle—kintu 9:03 AM-e ghame bheja thumb biometric machine nilo na. Kamrul Sir bollen "lack of ownership", ar lunch-er agei HR tomar termination ready kore fello.',
      survivalTip:
        '3 ghonta age ber hou, Rafiq Mama-ke agei set kore rakho, ba fingerprint scanner-er jonno pocket-e dry tissue rakho.',
      facedCharacter: 'Kamrul Sir',
    },
    ending_2: {
      title: '11:30 PM WhatsApp "Urgent Deck" Burnout',
      subtitle: '"Bhai, just 2-ta slide, shokal 8-tay client call"',
      description:
        'Raat 11:42-e thanda bhuna khichuri khawar shomoy 14th "Pls do the needful asap" WhatsApp ping ashar por tomar shesh neuron-tao chire gelo. Subject-e "Peace out" likhe 1-line resignation mail pathaye office group block kore dile.',
      survivalTip:
        'Read receipts off na kore raat 9-tar por kokhono WhatsApp khulba na.',
      facedCharacter: 'Kamrul Sir',
    },
    ending_3: {
      title: 'The "Bhaiya / Sir" Ego Clash',
      subtitle: 'MD-er samne ek VP-ke "Bhaiya" deke felle',
      description:
        'Bangladesh corporate culture-e shombodhon manei minefield. Boardroom townhall-e bhul kore Kamrul Sir-ke "Kamrul Bhaiya" bole felle. Puro room pin-drop silent, AC jeno 10 degree beshi thanda hoye gelo, ar bikel 4-tay Nusrat Apa hate severance letter dhoraye dilen.',
      survivalTip:
        'Doubt thaklei tomar 2 grade upor-er shobai "Sir" ba "Apa"—bhuleo "Bhaiya" na.',
      facedCharacter: 'Kamrul Sir',
    },
    ending_4: {
      title: 'Tong-er Dokan & Office Politics Scapegoat',
      subtitle: 'Cha-er dokan-er kotha kokhono cha-er dokan-e thake na',
      description:
        'Nicher tong-e ৳10-er doodh cha ar Benson hate management-er upor jhal jharchile. Unluckily, Sajid Bhaiya-er cousin-er bondhu thik tomar pechonei daraye chilo. Pordin shokalei Q3-er missed KPI-er official scapegoat hoye gele.',
      survivalTip:
        'Tong-er dokan-e shudhu company-er proshongsha koro naile cricket niye kotha bolo.',
      facedCharacter: 'Sajid Bhaiya',
    },
    ending_5: {
      title: 'The 3% Increment & Eid Bonus Illusion',
      subtitle: 'Inflation: 10%. Appraisal: "Market kharap, bhai."',
      description:
        'Shara bochor week-e 60 ghonta khatar por HR hate dilo ৳950 increment-er chithi, ar bollo Eid bonus "performance-er sathe adjust" hobe. Dhaka basha bhara dewar por wallet zero, tumi freelancing korte ber hoye gele.',
      survivalTip:
        'Appraisal season-er agei ekta side-hustle ba emergency bKash backup jomaye rakho.',
      facedCharacter: 'Nusrat Apa',
    },
    ending_6: {
      title: 'Chotu Syndrome / Personal Errands Refusal',
      subtitle: '"Amar bashar Wi-Fi bill-ta diye asho toh"',
      description:
        'Tumi bhodrobhabe Kamrul Sir-ke mone koraye dile je unar meyer school admission form ana ar DESCO bill dewa tomar JD-te nai. Uni 5 second takaye theke bollen, "Attitude problem." HR sathe sathei agree korlo.',
      survivalTip:
        'Personal kaj smartly Rafiq Mama-ke pass kore dao, naile hashi mukhe rickshaw bhara bill kore dao.',
      facedCharacter: 'Kamrul Sir',
    },
    ending_7: {
      title: 'No-Leave Culture & Dengue Medical Proof',
      subtitle: '"Platelet 45,000? Tobuo ki Zoom-e join korte parba?"',
      description:
        '103°F jor ar dengue NS1 positive report niye hospital bed-e shuye acho, emon shomoy Nusrat Apa 2 diner sick leave approve korte saline hate live selfie chailen. Tumi hospital band chire resignation likhe beche thakakei choose korle.',
      survivalTip:
        'Sanity zero-er upore rakho ar shottikar-er oshusthotar jonno kokhono sorry bolo na.',
      facedCharacter: 'Nusrat Apa',
    },
    ending_8: {
      title: 'The Credit-Stealer Presentation PIP',
      subtitle: 'Slide tomar, gola Sajid Bhaiya-er, ar PIP tomar kopale',
      description:
        'Raat 3-ta porjonto jege 40-slide strategy deck banale. Sajid Bhaiya cover theke tomar naam muche MD-er samne present kore standing ovation pelen—tarpor Kamrul Sir-ke bollen tomar "raw data-y formatting error chilo". 30-day PIP-te welcome.',
      survivalTip:
        'Protita draft-e boss-ke CC rakho ar meeting-er 5 minute ag porjonto deck-e watermark diye rakho.',
      facedCharacter: 'Sajid Bhaiya',
    },
    ending_9: {
      title: 'Monsoon / Hartal Mandatory Office Absconding',
      subtitle: 'Dhanmondi-te komor-shoman pani kono valid excuse na',
      description:
        'Mirpur-e hatu-shoman pani ar hothat blockade-e rastay ektao CNG nai dekhe tumi WFH chaile. Management declare korlo "WFH suspended", ar dui din pori tomake Absconding mark kore dilo.',
      survivalTip:
        'Nouka nao, Pathao bike expense koro, ba Gulshan-er kachakachi kono colleague-er bashay theke jao.',
      facedCharacter: 'Dhaka Commute',
    },
    ending_10: {
      title: 'Notice Period & NOC Hostage',
      subtitle: '90-day notice period vs. new offer letter',
      description:
        'Finally Gulshan-er ek MNC-te bhalo offer pele, kintu Nusrat Apa 90-day notice clause dekhaye bollen—3-jon intern train na korle ar shesh masher salary na charle Release Letter & NOC diben na. Tobuo tumi ber hoye ele—finally free.',
      survivalTip:
        'Hate NOC ar experience letter na pawa porjonto notun company-er naam bhuleo bolo na.',
      facedCharacter: 'Nusrat Apa',
    },
    ending_11: {
      title: 'Culture Mismatch — Forced Out',
      subtitle: '"Culture alignment" niye HR & Leadership-er sathe direct clash',
      description:
        'Ekta picnic skip korle shudhu HR-er khocha khete hoto—kintu jor kore "team-spirit" natok niye tumi direct Nusrat Apa ar Kamrul Sir-er mukhomukhi hoye gele. Leadership tomake "culture mismatch" tag diye biday kore dilo.',
      survivalTip:
        'Corporate culture speech-e bhodrobhabe matha naro—lorai bachiye rakho ashol salary ar leave-er jonno.',
      facedCharacter: 'Nusrat Apa & Kamrul Sir',
    },
    ending_12: {
      title: 'The "Wrong WhatsApp Group" Disaster',
      subtitle: 'Pathanor kotha "Tong Boys"-e, chole gelo "Official Management Group"-e',
      description:
        'Kamrul Sir-er tie ar Sajid Bhaiya-er PowerPoint skill niye hashi sticker shoho jhajhalo Banglish rant likhe friends group-er bodole Official Company Group-e send kore dile. GP data buffer koray "Delete for Everyone" fail korlo. 7 minute-ei terminated.',
      survivalTip:
        'Duita alada WhatsApp theme use koro, ba kono chat app-ei boss-er naam type koro na.',
      facedCharacter: 'Kamrul Sir',
    },
    ending_13: {
      title: 'The "16°C AC & Dress Code Police" Clash',
      subtitle: 'Gulshan-e hoodie pora = "Lack of Corporate Decorum"',
      description:
        'Office AC cold storage-er moto 16°C-e cholchilo, tai shirt-er upor ekta clean dark hoodie porechile. Nusrat Apa 2014 Dress Code Manual ber korlen, Kamrul Sir bollen tomake "unprofessional" lagche, ar tea break-er agei dorja dekhaye dewa holo.',
      survivalTip:
        'AC-er thanda theke bachte chair-er pechone shobshomoy ekta formal blazer jhulaye rakho.',
      facedCharacter: 'Nusrat Apa',
    },
    ending_14: {
      title: 'The "CCTV Break-Time Audit"',
      subtitle: 'Tong-e 14 minute = HR-e 40 minute-er interrogation',
      description:
        'HR lobby elevator-er CCTV footage tene timestamped spreadsheet pathalo: "Tea break: 11:12 AM to 11:26 AM (4 mins over)." Factory machine-er moto proti minute gona hochhe bujhe tumi Nusrat Apa-er desk-e ID card rekhe ber hoye ele.',
      survivalTip:
        'CCTV camera-er shamne diye jawar shomoy hate ekta notepad rakho, jeno dekhe mone hoy "urgent client call".',
      facedCharacter: 'Nusrat Apa',
    },
    ending_15: {
      title: 'The "MD\'s Bhaipo (Nepotism)" Replacement',
      subtitle: 'North South theke asha nijer replacement-ke nijei train korle',
      description:
        'Kamrul Sir tomake dui shopta dhore fresh graduate MD-er bhaipo-ke "mentor" korte bollen. Day 15-e HR bollo "role redundancy restructuring", tomar desk ar KPI shorashori bhaipo-ke diye tomake good luck janalo.',
      survivalTip:
        '"Visiting trainee"-er jonno nijer secret Excel macro-er 100% documentation kokhono likhe diyo na.',
      facedCharacter: 'MD Saheb',
    },
    ending_16: {
      title: 'The "Load-Shedding & Hotspot Blame"',
      subtitle: 'Mohammadpur-e DESCO outage tomar personal failure',
      description:
        'Shondhay 3 ghontar load-shedding ar broadband fiber cut howay foreign client-er live demo-er majhe mobile hotspot drop korlo. Kamrul Sir chillaye bollen, "Serious professional hole dual-ISP ar IPS backup rakho na keno?"—tarpor "reliability issues"-e terminated.',
      survivalTip:
        '20,000mAh power bank ar emergency data pack shoho duita SIM shobshomoy ready rakho.',
      facedCharacter: 'Kamrul Sir',
    },
    ending_17: {
      title: 'The "WFH Webcam Surveillance" Burnout',
      subtitle: '"Work from home"-e tana 8 ghonta live Zoom camera mandatory',
      description:
        'Management finally WFH dilo—shortho holo 9 AM to 6 PM unmuted mic ar webcam mukher dike tak kore Zoom call-e thakte hobe. 3 minute-er washroom break-er jonno boka khawar por tumi laptop chirotore bondho kore dile.',
      survivalTip:
        'WFH-e jodi live CCTV lage, tar cheye office-e giye free AC khawai bhalo.',
      facedCharacter: 'Sajid Bhaiya',
    },
    ending_18: {
      title: 'The "Mandatory Office Chanda" Drain',
      subtitle: 'MD birthday, Boss anniversary, HR farewell, Iftar party...',
      description:
        'Proti week-ei Nusrat Apa-er kach theke notun "voluntary" ৳1,500 bKash chanda tracker ashto. Boss-er wedding anniversary, Sajid Bhaiya-er baby shower ar 3-ta farewell cake-er pechone ordhek salary ure gelo. bKash balance bachate sheshmesh resign dile.',
      survivalTip:
        'Main savings alada bank account-e rakho ar chanda chaile bolo "bKash limit sesh".',
      facedCharacter: 'Nusrat Apa',
    },
    ending_19: {
      title: 'The "Promised Yesterday" Client Launch Crash',
      subtitle: 'Sales 3 masher feature 2 diner deadline-e sell kore esheche',
      description:
        'Sajid Bhaiya tomake na janayei Wednesday 5 PM-e bollen Friday-te client-ke full portal launch promise kora ache. MD-er shamne untested demo live crash korle Sajid tomar dike angul tule bollen, "Technical team-er execution issue." Dosh porlo tomar ghare.',
      survivalTip:
        'Ek line kaj dhorar agei impossible deadline-er shob risk email-e likhe janaye rakho.',
      facedCharacter: 'Sajid Bhaiya',
    },
    ending_20: {
      title: 'The "Infinite Probation Extension" Loop',
      subtitle: '3 masher probation period-er 15th month',
      description:
        'Offer letter-e 3 mash por confirmation ar salary review lekha chilo. Athocho proti quarter-e Nusrat Apa heshe bolten, "Management tomar leadership maturity aro 3 mash dekhte chay." Probation extension #5-e tumi finally hete ber hoye ele.',
      survivalTip:
        '6 masher moddhe confirmation na hole sathe sathe onno jaygay interview dewa shuru koro.',
      facedCharacter: 'Nusrat Apa',
    },
    ending_21: {
      title: 'The "Eid Ticket & Leave Rejection" Trap',
      subtitle: '3 week age Shohoz-e bus ticket ketecho; Chand Raat-e HR leave cancel korlo',
      description:
        'Shokal 6-tay online queue-te boshe Eid-e Bogura jawar Hanif Enterprise AC ticket ketechile. Jatra-er ager raate Nusrat Apa-er message: "Urgent client audit—shob Eid leave cancelled." Kamrul Sir-er spreadsheet-er cheye Amma-er biryani choose kore spot-ei resign dile.',
      survivalTip:
        'Non-refundable bus ba train ticket katar age HR-er stamp shoho kagoje Eid leave sign koraye nao.',
      facedCharacter: 'Nusrat Apa',
    },
    ending_22: {
      title: 'The "Surprise Client Floor Inspection"',
      subtitle: 'Desk-e ekta khali plastic cha-er cup nosto korlo "brand image"',
      description:
        'Ek European buyer na janayei 5th floor-e chole elen. Unluckily, tomar keyboard-er pashei Rafiq Mama-er adha-khawa doodh cha-er cup ar singara-er kagoj chilo. Kamrul Sir "sloppy housekeeping"-er dosh diye tomar contract cancel korlen.',
      survivalTip:
        '0.5 second-e snacks ar cha-er cup lukanor jonno desk-e shobshomoy ekta clean folder rakho.',
      facedCharacter: 'Client / Auditor',
    },
    ending_23: {
      title: 'The "Shared Excel #REF! Scapegoat"',
      subtitle: 'Tab delete korlen Sajid Bhaiya; "Last Modified"-e naam uthlo tomar',
      description:
        'Keu ekjon shared Master Sheet-er Q4 revenue formula muche 400 cell `#REF!` banaye diyeche. 2 minute por tumi ekta number dekhte file-ta kholay Excel-e Last Modified-e tomar naam dekhalo. Kamrul Sir Version History-er kono kothai shunte chailen na.',
      survivalTip:
        'Timestamped local backup save na kore kokhono company-er shared Excel sheet khulba na.',
      facedCharacter: 'Sajid Bhaiya',
    },
    ending_24: {
      title: 'The "VIP Protocol 4-Hour Dhaka Gridlock"',
      subtitle: 'Banani jam-e 0% battery ar phone-e Kamrul Sir-er chillachilli',
      description:
        'VIP movement-e Airport Road tana 4 ghonta bondho. Kakoli-te dom-bondho local bus-e 2% battery niye boshe acho, ar phone-e Kamrul Sir chillachhen "Gulshan venue-te ekhono pouchao ni keno?"—tumi shanto bhabe resignation text pathaye bus theke neme hete bashay cholle.',
      survivalTip:
        'Cross-city client errand-e raji howar age Dhaka traffic alert group check kore nao.',
      facedCharacter: 'Dhaka Commute',
    },
    ending_25: {
      title: 'The "LinkedIn \'Open To Work\' Snitch"',
      subtitle: '12 minute-ei HR-er burner account-e dhora porlo tomar green banner',
      description:
        'Tumi bhebechile silently LinkedIn-e "Open to Work (Recruiters Only)" on korecho. Kintu Nusrat Apa-er cousin ek recruitment agency-te kaj kore—screenshot niye shoja Kamrul Sir-ke forward korlo. Lunch-er agei "lack of loyalty"-te HR-e dak porlo.',
      survivalTip:
        'Dhaka corporate-e chakri kora obosthay kokhono public green #OpenToWork frame use koro na.',
      facedCharacter: 'Nusrat Apa',
    },
    ending_26: {
      title: 'Interview Not Passed',
      subtitle: 'Biometric thumb scan-er agei rejected',
      description:
        'Level 0 Dhaka job interview-te tumi fair pay, strict 9-to-5 ar work-life balance cheye felle. Nusrat Apa bhodro hashi diye tomar CV folder bondho korlen, Kamrul Sir note newa thamalen, ar security guard tomake lift porjonto egiye dilo.',
      survivalTip:
        'Dhaka corporate interview-te offer letter hate na pawa porjonto "we are a family" ar "flexible hours"-e utshaho niye matha naro.',
      facedCharacter: 'Interview Panel',
    },
    ending_27: {
      title: 'Three Strikes & Out',
      subtitle: 'Tana 3 bar promotion fail — 4th appraisal-e terminated',
      description:
        'Tana tinbar appraisal reject howar por HR-er dhoirjo shesh hoye gelo. 4th promotion attempt-ei Kamrul Sir tomar file-e "Zero Growth Potential" stamp mere dilen, ar Nusrat Apa hate dhoraye dilen one-way exit clearance.',
      survivalTip:
        'Attempt Promotion press korar age Sanity, Politics ar Boss Favor barao—ba aro Office Diary entry unlock koro.',
      facedCharacter: 'Kamrul Sir',
    },
    ending_28: {
      title: 'Fired from Intern Position',
      subtitle: '৳8,000-er Intern desk-eo tikte parle na',
      description:
        'Intern theke Contractual howar first promotion attempt-ei fail korle. Kamrul Sir bollen tumi "corporate hustle-er jonno enough hungry na", ar management tomar internship ar renew korlo na.',
      survivalTip:
        'First promotion try korar age desk task ar senior conversation diye Promotion Chance 60%-er upore tolo.',
      facedCharacter: 'Kamrul Sir',
    },
    ending_29: {
      title: 'Neglect of Duty (Task Bomb)',
      subtitle: 'Senior-er urgent !! task ignore korle jotokkhon na sheta explode holo',
      description:
        'Tumi onno kaje busy chile, ar edike ek senior-er desk yellow theke red hoye sheshe ticking bomb hoye gelo. Deadline bomb-ta floor-e phate porar sathe sathei Kamrul Sir gross neglect of duty-te tomake spot fire korlen.',
      survivalTip:
        'Yellow ! ba red !! alert dekhalei bomb howar agei oi desk-e click koro.',
      facedCharacter: 'Senior Team',
    },
    ending_30: {
      title: 'Caught in Part-Time Job (Against Company Policy)',
      subtitle: 'Beshi side hustle ar office time-e moonlighting',
      description:
        'Dhaka inflation-e tikte giye eker por ek part-time gig nichhile. Unluckily, tomar klanto chokh, IT Wi-Fi log ar leaked ek side-client invoice HR-er nojore porlo—strict no-moonlighting policy bhangar daye Nusrat Apa sathe sathe terminate korlen.',
      survivalTip:
        'Part-time job beshi spam koro na—protita side hustle company policy-te dhora porar risk baray.',
      facedCharacter: 'Nusrat Apa',
    },
    ending_31: {
      title: 'Harassment by Manager',
      subtitle: 'Opoman, bhoybhiti ba chup thakar jonno kono paycheck-i jothesto na.',
      description:
        'Shuru hoyechilo late shift-e demeaning comment diye, erpor office hour-er baire intrusive message ar prochhonno humki je tomar annual appraisal tomar chup thakar upor nirbhor korche. Revenue-ana ek manager-ke bachate jokhon senior leadership puro bishoyta eriye gelo, tokhon tumi protita screenshot ar message save kore nijer dignity-er jonno nijer shorthotei ber hoye ele.',
      survivalTip:
        'Date ar screenshot shoho protita incident document koro, bishwosto manush-ke janao, ar mone rakho: workplace harassment kokhonoi employee-er dosh na. Unsafe environment chere asha self-respect-er porichoy.',
      facedCharacter: 'Senior Management',
      easterEggHint: 'Secret: Late-hour office boundary encounter',
    },
    ending_32: {
      title: 'Fired for Being Sick',
      subtitle: 'Shottikar-er medical emergency theke recover korar shomoy-ei terminated.',
      description:
        'Shopta-er por shopta klanti-kor overtime-er por tomar shorir sheshmesh bhenge porlo. Agei team-ke janano ar strict bed rest lekha valid doctor prescription submit korar poreo management tomar oshusthotake "unreliable attendance" bole uraye dilo ar shustho hoye desk-e ferar agei termination notice dhoraye dilo.',
      survivalTip:
        'Kono company tomar shasther malik na. Medical leave request ar approval-er written record rakho, labor rights jano, ar recovery-ke priority dao—chakri abar pawa jay, shorir na.',
      facedCharacter: 'HR & Management',
      easterEggHint: 'Secret: Dangerously low Health niyeo kaj chaliye jawa',
    },
    ending_33: {
      title: 'Thanos Snapped: Position Dusted',
      subtitle: '"Sir, amar bhalo lagche na..." — Org chart-er 50% ek nimishei gayeb.',
      description:
        'Urgent global town hall-er majhpothe Chairman hate pore nilen 6-ta KPI gem boshano chokchoke Golden Synergy Gauntlet. "Perfectly balanced, jemon shob quarterly budget howa uchit," fishfish kore bolei dilen ek snap. Office-er ordhek chair, tomar office mug, laptop ar tomar puro job title golden cosmic dhuloy miliye gelo.',
      survivalTip:
        'Cosmic restructuring-o randomly 50% headcount-e hit kore—Resistance Log high rakho ar CV-ta prithibir baire backup kore rakho.',
      facedCharacter: 'The Chairman (Gauntlet Mode)',
      easterEggHint: 'Secret: Position badge-e 6-ta stone, ba 50% balance',
    },
  },
};
