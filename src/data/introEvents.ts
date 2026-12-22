import type {
  Choice,
  CompanyProfile,
  DialogueNode,
  Scenario,
  SceneContext,
  SpeakerId,
  Stats,
  WeatherType,
} from '../types/game';

export interface IntroEventChoice {
  id: string;
  label: string;
  hint?: string;
  effects: Partial<Stats>;
  replyText: string;
  xpReward?: number;
}

export interface IntroEventTemplate {
  id: string;
  title: string;
  speaker: SpeakerId;
  speakerName: string;
  speakerRole: string;
  context: SceneContext;
  weather?: WeatherType;
  buildText: (company: CompanyProfile) => string;
  choices: IntroEventChoice[];
}

export const DAY1_INTRO_EVENT_POOL: readonly IntroEventTemplate[] = [
  {
    id: 'd1_intro_01',
    title: 'Biometric Thumbprint Scanner Rejection',
    speaker: 'hr',
    speakerName: 'Nusrat Apa',
    speakerRole: 'HR & People Lead',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `Welcome to ${c.name} (${c.location})! First Day 1 hurdle: our biometric machine rejected your sweaty thumb three times at the ${c.department} door. Security guard is watching.`,
    choices: [
      {
        id: 'wipe_thumb',
        label: '“Wipe thumb on tissue & register both index fingers, Apa!”',
        effects: { bossFavor: 5 },
        replyText: 'Eibar beep korse Apa! 8:59 AM punch confirmed!',
        xpReward: 5,
      },
      {
        id: 'joke_scanner',
        label: '“Scanner-er ektu cha lagbe mone hoy, Apa!”',
        effects: { politics: 5 },
        replyText: 'Haha, Rafiq Mama-ke diye clean korai nibo ekhoni.',
        xpReward: 5,
      },
      {
        id: 'sigh_queue',
        label: '“Stand quietly in the 9:01 AM punch line and breathe.”',
        effects: { sanity: 5 },
        replyText: 'Shanti moto line-e darai register korlam.',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_02',
    title: 'Sir vs Bhaiya Hierarchy Guide',
    speaker: 'senior',
    speakerName: 'Sajid Bhaiya',
    speakerRole: 'Senior Team Lead',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `Psst, welcome to ${c.department} at ${c.name}! Quick survival lesson before you open your mouth: anyone two grades above you is "Sir" or "Apa"—never "Bhaiya" in front of management.`,
    choices: [
      {
        id: 'memorize_chart',
        label: '“Noted Bhaiya! Memorizing the Sir/Apa chart right now!”',
        effects: { politics: 6 },
        replyText: 'Ekdom clear Bhaiya—kono pronouncement risk nibo na!',
        xpReward: 5,
      },
      {
        id: 'ask_boss_pref',
        label: '“Should I call Kamrul Sir ‘Boss’ or ‘Sir’ in emails?”',
        effects: { bossFavor: 5 },
        replyText: 'Always "Dear Sir", bujhe gesi!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_03',
    title: 'Added to 6 Official WhatsApp Groups',
    speaker: 'senior',
    speakerName: 'Sajid Bhaiya',
    speakerRole: 'Senior Team Lead',
    context: 'whatsapp',
    weather: 'sunny',
    buildText: (c) =>
      `Ping! You just got added to 6 WhatsApp groups for ${c.name}: "${c.department} Ops", "${c.sector} War Room", "Morning Punch Check", "Urgent-ASAP", "Birthday Chanda", and "Tong Sync".`,
    choices: [
      {
        id: 'thumbs_up_all',
        label: '“Send 👍 in all 6 groups and pin the War Room chat!”',
        effects: { bossFavor: 5, sanity: -3 },
        replyText: 'Joined & noted in all 6 groups, Bhaiya!',
        xpReward: 5,
      },
      {
        id: 'mute_tong',
        label: '“Pin Ops & War Room, quietly mute Birthday & Tong for 8 hours.”',
        effects: { sanity: 5, politics: 3 },
        replyText: 'Important gulo pin kore rakhlam, shanti!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_04',
    title: 'Rafiq Mama’s First Doodh Cha Diplomacy',
    speaker: 'peon',
    speakerName: 'Rafiq Mama',
    speakerRole: 'Office Peon',
    context: 'tong',
    weather: 'sunny',
    buildText: (c) =>
      `Assalamu Alaikum mama! Welcome to ${c.name}'s ${c.department} floor! Ami Rafiq. Ei office-er sob secret intel amar kachhei thake—aajke doodh cha naki lal cha khaben?`,
    choices: [
      {
        id: 'doodh_cha',
        label: '“Ek cup kadak doodh cha, Mama! Apnar number save korlam.”',
        effects: { politics: 6, sanity: 3 },
        replyText: 'Mama, apni toh amar Day 1 ally!',
        xpReward: 5,
      },
      {
        id: 'lal_cha',
        label: '“Lal cha with lebu, Mama—keep me posted on boss mood!”',
        effects: { sanity: 5, politics: 4 },
        replyText: 'Fresh lal cha ar floor-er khobor duitai lagbe Mama!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_05',
    title: 'IT Celeron Laptop Handover',
    speaker: 'hr',
    speakerName: 'Nusrat Apa',
    speakerRole: 'HR & People Lead',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `IT just dropped off your ${c.name} workstation for ${c.department}: a 2017 laptop with 4GB RAM, three missing keycaps, and a charger taped with black electrical tape.`,
    choices: [
      {
        id: 'smile_accept',
        label: '“Thank you Apa! A true craftsman blames no hardware!”',
        effects: { bossFavor: 6, sanity: -2 },
        replyText: '4GB RAM-ei 40-tab Excel chalabo Apa!',
        xpReward: 5,
      },
      {
        id: 'ask_it_ram',
        label: '“Sign the asset form & politely whisper to IT for an extra mouse.”',
        effects: { politics: 5, sanity: 3 },
        replyText: 'Asset sign kore disi, ekta spare mouse arrange hoye gese!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_06',
    title: '16°C Arctic AC Desk Seat',
    speaker: 'boss',
    speakerName: 'Kamrul Sir',
    speakerRole: 'Department Head',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `Your new ${c.department} desk at ${c.name} sits directly under the 16°C central AC vent. Outside ${c.location} is 36°C heat; inside feels like a frozen fish storage.`,
    choices: [
      {
        id: 'embrace_ac',
        label: '“Love the chill, Sir! Keeps my spreadsheets crisp!”',
        effects: { bossFavor: 5, sanity: -2 },
        replyText: 'Ekdom European office feel dichhe Sir!',
        xpReward: 5,
      },
      {
        id: 'ask_blazer_rule',
        label: '“Keep a formal blazer on my chair back for AC survival.”',
        effects: { sanity: 6 },
        replyText: 'Formal blazer thakle thanda-o lagbe na, dress code-o safe!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_07',
    title: 'Mandatory Morning Huddle Self-Introduction',
    speaker: 'boss',
    speakerName: 'Kamrul Sir',
    speakerRole: 'Department Head',
    context: 'meeting',
    weather: 'sunny',
    buildText: (c) =>
      `Attention ${c.department}! Before we start at ${c.name}, our new joiner will give a 30-second "high-energy" intro plus one fun fact in front of all 14 teammates.`,
    choices: [
      {
        id: 'fun_fact_excel',
        label: '“Hi team! Fun fact: I dream in VLOOKUP & love deadlines!”',
        effects: { bossFavor: 6, politics: 3 },
        replyText: 'Sobai clap dichhe—solid first impression!',
        xpReward: 5,
      },
      {
        id: 'fun_fact_cricket',
        label: '“Excited to learn from you all—and always down for tong cricket talk!”',
        effects: { politics: 7 },
        replyText: 'Team-er mukhe hashi fute gese!',
        xpReward: 5,
      },
      {
        id: 'short_polite',
        label: '“Keep it crisp, smile warmly, and sit down in 15 seconds.”',
        effects: { sanity: 5 },
        replyText: 'Short & sweet, zero awkwardness!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_08',
    title: 'Blurry ID Lanyard Photo',
    speaker: 'hr',
    speakerName: 'Nusrat Apa',
    speakerRole: 'HR & People Lead',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `Here is your official ${c.name} lanyard! Your photo looks like a 2009 webcam mugshot, and HR requires it visible around your neck everywhere inside ${c.location} HQ.`,
    choices: [
      {
        id: 'wear_proud',
        label: '“Wear it proudly—lanyard badge energy unlocked, Apa!”',
        effects: { bossFavor: 5 },
        replyText: 'ID card golay jhulaye official hoye gelam Apa!',
        xpReward: 5,
      },
      {
        id: 'crop_smirk',
        label: '“Laugh it off with colleagues: ‘Passport photo at least matches!’”',
        effects: { politics: 5, sanity: 3 },
        replyText: 'Sobai nije-nijeder ID photo dekhiye hashchhe!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_09',
    title: 'Mysterious Sticky Note Under Keyboard',
    speaker: 'senior',
    speakerName: 'Sajid Bhaiya',
    speakerRole: 'Senior Team Lead',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `While wiping your ${c.department} desk at ${c.name}, you find a yellow sticky note taped under the keyboard: "NEVER touch column Z in the Master Sheet. Ask nobody why."`,
    choices: [
      {
        id: 'heeed_warning',
        label: '“Pocket the note & swear an oath never to edit column Z.”',
        effects: { sanity: 5, politics: 4 },
        replyText: 'Previous person-er warning maantei hobe Bhaiya!',
        xpReward: 5,
      },
      {
        id: 'ask_sajid_hint',
        label: '“Show Sajid Bhaiya casually & ask who maintained this sheet.”',
        effects: { politics: 6 },
        replyText: 'Sajid Bhaiya whispered: "Good catch, ami pore explain korbo."',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_10',
    title: 'Office Wi-Fi Password & Blocked Sites',
    speaker: 'senior',
    speakerName: 'Sajid Bhaiya',
    speakerRole: 'Senior Team Lead',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `Welcome to ${c.name}! IT just gave you the ${c.department} Wi-Fi password ("${c.sector}@2026#NoYoutube"). YouTube, Spotify, and job portals are blocked on office LAN.`,
    choices: [
      {
        id: 'focus_mode',
        label: '“Who needs YouTube when office spreadsheets are this thrilling!”',
        effects: { bossFavor: 5 },
        replyText: 'Pure focus mode on office Wi-Fi, Bhaiya!',
        xpReward: 5,
      },
      {
        id: 'use_mobile_data',
        label: '“Quietly keep mobile data on standby just for Spotify.”',
        effects: { sanity: 6 },
        replyText: 'Lo-fi beats on headphones + mobile data = peace!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_11',
    title: 'New Joiner 10:30 AM Singara Treat Tradition',
    speaker: 'peon',
    speakerName: 'Rafiq Mama',
    speakerRole: 'Office Peon',
    context: 'tong',
    weather: 'sunny',
    buildText: (c) =>
      `Mama, ${c.name}-er ${c.department} team bole new joiner ashle naki Day 1-e singara-samucha treat dey! 6 jon colleague desk-e takaye achhe.`,
    choices: [
      {
        id: 'buy_singara_treat',
        label: '“Treat the whole row to ৳150 hot singara & cha!”',
        hint: 'Wallet -150, Politics +10',
        effects: { walletBdt: -150, politics: 10, bossFavor: 4 },
        replyText: 'Ei nen Mama ৳150, sobaike gorom singara den!',
        xpReward: 5,
      },
      {
        id: 'promise_first_salary',
        label: '“Laugh & promise a mega biryani treat on first salary day!”',
        effects: { politics: 5 },
        replyText: 'First salary-tei boro treat hobe, promise!',
        xpReward: 5,
      },
      {
        id: 'share_biscuits',
        label: '“Bring out a packet of Olympic biscuits from your bag instead.”',
        effects: { sanity: 4, politics: 3 },
        replyText: 'Cha-er sathe biscuit share korlei mood fresh!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_12',
    title: 'HR Email Signature Calibri Police',
    speaker: 'hr',
    speakerName: 'Nusrat Apa',
    speakerRole: 'HR & People Lead',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `Before sending any email from ${c.name}, set your ${c.department} signature strictly to Calibri 11pt navy blue with our ${c.sector} slogan. Kamrul Sir spots Arial from across the floor!`,
    choices: [
      {
        id: 'exact_calibri',
        label: '“Copy-paste exact template & test-send it to myself, Apa!”',
        effects: { bossFavor: 6 },
        replyText: 'Pixel-perfect Calibri 11pt signature set kore disi Apa!',
        xpReward: 5,
      },
      {
        id: 'thank_detail',
        label: '“Thank Apa for saving me from a Day 1 formatting scolding.”',
        effects: { politics: 5 },
        replyText: 'Bhalo warning dilen Apa, bachay dilen!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_13',
    title: 'Boss’s Cricket Team Loyalty Test',
    speaker: 'boss',
    speakerName: 'Kamrul Sir',
    speakerRole: 'Department Head',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `Before we assign your first ${c.name} file—big question for ${c.department} culture: BPL match tonight—you support Dhaka, Cumilla, or whichever team wins?`,
    choices: [
      {
        id: 'support_boss_team',
        label: '“Always whichever team you back, Sir—you clearly know cricket!”',
        effects: { bossFavor: 7 },
        replyText: 'Kamrul Sir smiled wide: "Smart boy/girl!"',
        xpReward: 5,
      },
      {
        id: 'diplomatic_bd',
        label: '“As long as Bangladesh tigers shine, I cheer every six, Sir!”',
        effects: { politics: 6, sanity: 2 },
        replyText: 'Safe & diplomatic answer—everyone nodded!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_14',
    title: '40-Slide "We Are a Family" Orientation',
    speaker: 'hr',
    speakerName: 'Nusrat Apa',
    speakerRole: 'HR & People Lead',
    context: 'meeting',
    weather: 'sunny',
    buildText: (c) =>
      `Slide 38 of ${c.name}’s Day 1 deck: "In ${c.sector}, ${c.department} isn't just a team—we are a family!" The projector has been humming for 45 minutes straight.`,
    choices: [
      {
        id: 'nod_take_notes',
        label: '“Scribble ‘Family Values’ in your notebook while making eye contact.”',
        effects: { bossFavor: 5, politics: 4 },
        replyText: 'HR nodded approvingly at your notebook!',
        xpReward: 5,
      },
      {
        id: 'sip_water_stay_zen',
        label: '“Sip cold water & mentally plan your 5 PM escape route.”',
        effects: { sanity: 6 },
        replyText: 'Calm mind preserved through all 40 slides!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_15',
    title: 'Lunch Box vs Hotel Biryani Debate',
    speaker: 'senior',
    speakerName: 'Sajid Bhaiya',
    speakerRole: 'Senior Team Lead',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `Day 1 lunch preview at ${c.name} (${c.location}): half of ${c.department} heats home-cooked tiffin in one tiny microwave, and the other half orders spicy kacchi every day.`,
    choices: [
      {
        id: 'join_tiffin_club',
        label: '“Team Home Tiffin! Saves Wallet BDT and afternoon sleepiness!”',
        effects: { sanity: 6 },
        replyText: 'Basha-r khabar-ei energy thakbe!',
        xpReward: 5,
      },
      {
        id: 'join_biryani_crew',
        label: '“Mix it up—join the group lunch table to network!”',
        effects: { politics: 6 },
        replyText: 'Lunch table-ei sob department politics shikha jay!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_16',
    title: 'Jammed Ricoh Copier Baptism',
    speaker: 'peon',
    speakerName: 'Rafiq Mama',
    speakerRole: 'Office Peon',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `Mama! ${c.name}-er ${c.department} printer-ta abar paper jam korse! Every new joiner has to learn the secret "open tray 2, tap the side gently" ritual.`,
    choices: [
      {
        id: 'learn_ritual',
        label: '“Watch Mama’s technique & clear the jammed A4 sheet smoothly!”',
        effects: { politics: 6, bossFavor: 3 },
        replyText: 'Printer chalu! Mastered the office hardware!',
        xpReward: 5,
      },
      {
        id: 'help_staple',
        label: '“Hold the stack of prints & help Mama staple them neatly.”',
        effects: { sanity: 4, politics: 5 },
        replyText: 'Rafiq Mama grinned: "Apni toh boro helpful!"',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_17',
    title: 'Final_v2_FINAL_Approved_NEW.xlsx Handover',
    speaker: 'senior',
    speakerName: 'Sajid Bhaiya',
    speakerRole: 'Senior Team Lead',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `Here is the shared ${c.department} drive for ${c.name}. Always open "Report_Final_v2_FINAL_Approved_NEW.xlsx"—never "Report_Final_FINAL.xlsx", that one belongs to 2023!`,
    choices: [
      {
        id: 'bookmark_exact_file',
        label: '“Star the exact file & keep a timestamped local backup!”',
        effects: { bossFavor: 5, sanity: 4 },
        replyText: 'Wrong version-er trap-e ar porbo na Bhaiya!',
        xpReward: 5,
      },
      {
        id: 'laugh_naming',
        label: '“Smile: ‘Classic corporate versioning—I speak fluent FINAL_v9!’”',
        effects: { politics: 5 },
        replyText: 'Sajid Bhaiya laughed: "Tumi jaldi pick kore niba!"',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_18',
    title: 'Elevator Dress-Code Audit',
    speaker: 'hr',
    speakerName: 'Nusrat Apa',
    speakerRole: 'HR & People Lead',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `Quick ${c.location} lobby reminder for ${c.name}: Mon–Thu is strict business formal in ${c.department}. Sneakers or hoodies without a blazer earn an instant HR eyebrow raise.`,
    choices: [
      {
        id: 'ironed_collar',
        label: '“Ironed shirt & tucked-in discipline every single weekday, Apa!”',
        effects: { bossFavor: 6 },
        replyText: 'Dress code niye kono complaint paben na Apa!',
        xpReward: 5,
      },
      {
        id: 'casual_friday_hope',
        label: '“Got it Apa—counting down to Smart Casual Thursday/Friday!”',
        effects: { sanity: 4, politics: 3 },
        replyText: 'Weekend-er kachhe gele ektu relief pabo!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_19',
    title: 'Silent Senior with 48 Excel Tabs',
    speaker: 'senior',
    speakerName: 'Sajid Bhaiya',
    speakerRole: 'Senior Team Lead',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `Over in the corner of ${c.name}’s ${c.department} bay sits a senior who hasn't blinked since 8:30 AM and has 48 open Excel tabs. How do you break the ice?`,
    choices: [
      {
        id: 'quiet_respect',
        label: '“Give a respectful nod & bring questions only in a tidy bullet list.”',
        effects: { politics: 6, bossFavor: 3 },
        replyText: 'Smart move—uninterrupted seniors become great mentors!',
        xpReward: 5,
      },
      {
        id: 'focus_own_desk',
        label: '“Set up your own keyboard quietly and match their focus.”',
        effects: { sanity: 5 },
        replyText: 'Calm workspace energy established!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_20',
    title: 'MD Glass-Cabin Corridor Etiquette',
    speaker: 'boss',
    speakerName: 'Kamrul Sir',
    speakerRole: 'Department Head',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `Important ${c.name} floor rule: when walking past the MD’s glass cabin in ${c.location}, always carry a notebook or folder—never walk empty-handed looking relaxed!`,
    choices: [
      {
        id: 'decoy_folder',
        label: '“Keep a clean ‘Urgent Operations’ folder ready on my desk, Sir!”',
        effects: { politics: 6, bossFavor: 4 },
        replyText: 'Walk past the cabin like a CEO-in-training, Sir!',
        xpReward: 5,
      },
      {
        id: 'nod_hustle',
        label: '“Walk briskly and look deeply focused on Q4 KPIs!”',
        effects: { bossFavor: 5 },
        replyText: 'Busy posture 100% locked in Sir!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_21',
    title: 'Secret Back-Alley Shortcut Out of Dhaka Traffic',
    speaker: 'peon',
    speakerName: 'Rafiq Mama',
    speakerRole: 'Office Peon',
    context: 'commute',
    weather: 'traffic',
    buildText: (c) =>
      `Mama, ${c.location}-er main road bikale jam hoye jay! ${c.name}-e join korsen jokhon, amar kachhe rickshaw-r ekta secret goli shortcut achhe—bolbo?`,
    choices: [
      {
        id: 'take_shortcut',
        label: '“Yes Mama! Save me 40 minutes of Dhaka gridlock every evening!”',
        effects: { sanity: 6, politics: 4 },
        replyText: 'Ei shortcut toh life-saver Mama, dhonnobad!',
        xpReward: 5,
      },
      {
        id: 'mark_bus_stop',
        label: '“Also show me the nearest Metro / bus drop point, Mama!”',
        effects: { sanity: 5 },
        replyText: 'Backup route ready thakle monsoon-eo tension nai!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_22',
    title: 'Email CC & BCC Survival Drill',
    speaker: 'boss',
    speakerName: 'Kamrul Sir',
    speakerRole: 'Department Head',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `Day 1 ${c.department} communication rule at ${c.name}: never send external ${c.sector} emails without keeping me in CC—and watch carefully before hitting Reply All!`,
    choices: [
      {
        id: 'cc_always',
        label: '“Double-check To, CC, and attachments twice before hitting Send, Sir!”',
        effects: { bossFavor: 6 },
        replyText: 'Zero Reply-All disasters on my watch, Sir!',
        xpReward: 5,
      },
      {
        id: 'save_draft_check',
        label: '“I will draft first, wait 30 seconds, then verify recipients.”',
        effects: { sanity: 4, politics: 4 },
        replyText: 'Safe & calm workflow, Sir!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_23',
    title: 'Buzzword Probation KPI Sheet',
    speaker: 'hr',
    speakerName: 'Nusrat Apa',
    speakerRole: 'HR & People Lead',
    context: 'meeting',
    weather: 'sunny',
    buildText: (c) =>
      `Please sign your ${c.name} (${c.department}) KPI form! Top goals: "Ownership", "Synergy", "Proactive Agility", and "Zero Pending Files After 5 PM".`,
    choices: [
      {
        id: 'sign_enthusiastic',
        label: '“Sign enthusiastically: ‘Synergy + Ownership is my middle name!’”',
        effects: { bossFavor: 6 },
        replyText: 'Signed with full corporate spirit, Apa!',
        xpReward: 5,
      },
      {
        id: 'ask_metric',
        label: '“Sign neatly & ask politely which tasks count most toward promotion.”',
        effects: { politics: 5, sanity: 3 },
        replyText: 'Clear KPI bujhe niye sign korlam Apa!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_24',
    title: '"Quick 5-Minute" 90-Minute Orientation Talk',
    speaker: 'boss',
    speakerName: 'Kamrul Sir',
    speakerRole: 'Department Head',
    context: 'meeting',
    weather: 'sunny',
    buildText: (c) =>
      `Kamrul Sir pulled up a whiteboard at ${c.name} for a "quick 5-minute" history of ${c.department} in ${c.sector}. It is now minute 68 and he just drew Box #12.`,
    choices: [
      {
        id: 'nod_fascinated',
        label: '“Say ‘What an inspiring growth journey, Sir!’ and nod intently.”',
        effects: { bossFavor: 7, sanity: -2 },
        replyText: 'Sir looked thrilled and finally wrapped up!',
        xpReward: 5,
      },
      {
        id: 'quiet_notes',
        label: '“Sketch neat process boxes so you stay awake & look engaged.”',
        effects: { sanity: 4, bossFavor: 3 },
        replyText: 'Whiteboard diagram complete—ready for real work!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_25',
    title: 'Birthday & bKash Chanda Tracker Signup',
    speaker: 'hr',
    speakerName: 'Nusrat Apa',
    speakerRole: 'HR & People Lead',
    context: 'whatsapp',
    weather: 'sunny',
    buildText: (c) =>
      `Welcome to ${c.name}! Drop your birthday date in the ${c.department} sheet so we can add you to our "Voluntary Birthday Cake & Farewell Gift" rotation.`,
    choices: [
      {
        id: 'cheerful_add',
        label: '“Add my date cheerfully—team celebrations keep spirits high!”',
        effects: { politics: 6 },
        replyText: 'Date likhe disi Apa—cake-er din missed hobe na!',
        xpReward: 5,
      },
      {
        id: 'budget_aware',
        label: '“Add date politely while silently budgeting your bKash wallet.”',
        effects: { sanity: 5, politics: 3 },
        replyText: 'Wallet safety-o rakhbo, team-er satheo thakbo!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_26',
    title: 'Leaning Office Chair Negotiation',
    speaker: 'peon',
    speakerName: 'Rafiq Mama',
    speakerRole: 'Office Peon',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `Mama, ${c.department} desk-e apnar chair-ta ektu bame hele thake! ${c.name}-er store room-e ekta bhalo cushioned swivel chair achhe—change kore dibo?`,
    choices: [
      {
        id: 'swap_chair',
        label: '“Oh yes Mama! Save my lower back on Day 1 please!”',
        effects: { sanity: 7, politics: 3 },
        replyText: 'Smooth swivel chair set! Komor beche gelo Mama!',
        xpReward: 5,
      },
      {
        id: 'share_credit',
        label: '“Swap it & help Mama roll the old one out quietly.”',
        effects: { politics: 6, sanity: 4 },
        replyText: 'Rafiq Mama smiled: "Ekdom bhodro manush!"',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_27',
    title: 'Desk Intercom Ringing for Former Staff',
    speaker: 'senior',
    speakerName: 'Sajid Bhaiya',
    speakerRole: 'Senior Team Lead',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `Ring-ring! The intercom on your new ${c.name} desk keeps ringing from other floors asking for the previous ${c.department} person who resigned last Thursday.`,
    choices: [
      {
        id: 'polite_redirect',
        label: '“Answer crisply: ‘New joiner here—how can I assist you today?’”',
        effects: { bossFavor: 5, politics: 4 },
        replyText: 'Professional caller impression locked in from Day 1!',
        xpReward: 5,
      },
      {
        id: 'log_caller',
        label: '“Take a neat sticky note message & check with Sajid Bhaiya.”',
        effects: { sanity: 4, politics: 5 },
        replyText: 'No missed follow-ups—Sajid Bhaiya gave a thumbs up!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_28',
    title: 'Load-Shedding & IPS Ctrl+S Drill',
    speaker: 'senior',
    speakerName: 'Sajid Bhaiya',
    speakerRole: 'Senior Team Lead',
    context: 'office',
    weather: 'night',
    buildText: (c) =>
      `Blink! ${c.location} grid just flickered for 2 seconds while ${c.name}’s generator kicked in. In ${c.department}, pressing Ctrl+S every 90 seconds is muscle memory!`,
    choices: [
      {
        id: 'autosave_on',
        label: '“Turn on AutoSave AND tap Ctrl+S like a nervous pianist!”',
        effects: { sanity: 5, bossFavor: 3 },
        replyText: 'Ekta cell-o harabe na load-shedding-e!',
        xpReward: 5,
      },
      {
        id: 'check_ups',
        label: '“Check battery backup & keep mobile hotspot ready just in case.”',
        effects: { politics: 4, sanity: 4 },
        replyText: 'Backup ready—zero outage panic!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_29',
    title: '14-Floor Elevator Small Talk with Leadership',
    speaker: 'boss',
    speakerName: 'Kamrul Sir',
    speakerRole: 'Department Head',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `You step into the ${c.location} elevator at ${c.name} and realize MD Sir & Kamrul Sir are standing right beside you heading up to ${c.department}. Awkward 20-second silence!`,
    choices: [
      {
        id: 'polite_salam',
        label: '“Offer a confident ‘Assalamu Alaikum Sir, excited for Day 1!’”',
        effects: { bossFavor: 7 },
        replyText: 'MD Sir nodded warmly: "Welcome aboard!"',
        xpReward: 5,
      },
      {
        id: 'hold_door_button',
        label: '“Politely press their floor button & step back smoothly.”',
        effects: { politics: 5, bossFavor: 3 },
        replyText: 'Effortless corporate etiquette!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_30',
    title: 'Payroll Bank Account & 14 Passport Photos',
    speaker: 'hr',
    speakerName: 'Nusrat Apa',
    speakerRole: 'HR & People Lead',
    context: 'office',
    weather: 'sunny',
    buildText: (c) =>
      `Last ${c.name} onboarding checklist for ${c.department}: NID photocopy, TIN certificate, nominee form, and 4 more passport-size photos with blue background for payroll!`,
    choices: [
      {
        id: 'folder_ready',
        label: '“Hand over your pre-sorted clear file—all copies already attached!”',
        effects: { bossFavor: 6, sanity: 3 },
        replyText: 'Nusrat Apa beamed: "Most organized Day 1 hire ever!"',
        xpReward: 5,
      },
      {
        id: 'confirm_payday',
        label: '“Submit forms & politely confirm salary cycle date.”',
        effects: { politics: 4, sanity: 4 },
        replyText: 'Salary cycle clear, file complete!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_31',
    title: 'Tong-er Dokan Day 1 Unofficial Briefing',
    speaker: 'peon',
    speakerName: 'Rafiq Mama',
    speakerRole: 'Office Peon',
    context: 'tong',
    weather: 'traffic',
    buildText: (c) =>
      `Downstairs tong-e eshe ${c.name}-er real story shunlen: ${c.department}-e ke boss-er favorite, kon senior credit ney, ar kon time-e Kamrul Sir round dey!`,
    choices: [
      {
        id: 'listen_memorize',
        label: '“Listen silently, nod wisely, and praise the office tea!”',
        effects: { politics: 7, sanity: 2 },
        replyText: 'Tong-e chup kore shona-i best strategy!',
        xpReward: 5,
      },
      {
        id: 'head_up_early',
        label: '“Thank everyone & head back upstairs 3 minutes early.”',
        effects: { bossFavor: 5, sanity: 3 },
        replyText: 'Intel nilam, ekhon sharp desk-e boshlam!',
        xpReward: 5,
      },
    ],
  },
  {
    id: 'd1_intro_32',
    title: '5 PM Deadline & Office Culture Briefing',
    speaker: 'boss',
    speakerName: 'Kamrul Sir',
    speakerRole: 'Department Head',
    context: 'office',
    weather: 'sunny',
    buildText: (c) => {
      const tierNote =
        c.cultureTier === 'heaven'
          ? 'People actually support each other here—great Health regen & patient deadlines, though 5 PM discipline still matters!'
          : c.cultureTier === 'hell'
          ? 'This is a pressure-cooker Hell tower: desk alerts escalate FAST and late overtime drains extra Sanity!'
          : 'Watch your seniors’ desks for yellow (!) and red (!!) alerts—submit before 5:00 PM for Boss Favor!';
      return `Final ${c.department} briefing at ${c.name} (${c.sector}): ${tierNote} Ready to clock in on your first shift?`;
    },
    choices: [
      {
        id: 'early_submissions',
        label: '“Ready Sir! Early submissions & zero task bombs!”',
        effects: { bossFavor: 6 },
        replyText: '5:00 PM-er agei sob submit korbo Sir!',
        xpReward: 5,
      },
      {
        id: 'pace_sanity',
        label: '“Locked in Sir! Keeping Health & Politics balanced too!”',
        effects: { sanity: 5, politics: 3 },
        replyText: 'Game plan ready—let’s survive & climb!',
        xpReward: 5,
      },
    ],
  },
];

function toDialogueNode(
  template: IntroEventTemplate,
  company: CompanyProfile,
  nodeId: 'intro_1' | 'intro_2',
  nextNodeId?: 'intro_2'
): DialogueNode {
  const mappedChoices: Choice[] = template.choices.map((c, idx) => ({
    id: `${template.id}_${nodeId}_c${idx + 1}_${c.id}`,
    label: c.label,
    hint: c.hint,
    effects: c.effects,
    nextNodeId,
    replyText: c.replyText,
    xpReward: c.xpReward ?? 5,
  }));

  return {
    id: nodeId,
    speaker: template.speaker,
    speakerName: template.speakerName,
    speakerRole: template.speakerRole,
    context: template.context,
    weather: template.weather ?? 'sunny',
    text: template.buildText(company),
    choices: mappedChoices,
  };
}

export function buildRandomCompanyIntroScenario(
  company: CompanyProfile,
  excludeIds: string[] = []
): { scenario: Scenario; pickedIds: string[] } {
  const filtered = DAY1_INTRO_EVENT_POOL.filter(
    (item) => !excludeIds.includes(item.id)
  );
  const candidates =
    filtered.length >= 2 ? [...filtered] : [...DAY1_INTRO_EVENT_POOL];

  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = candidates[i];
    candidates[i] = candidates[j];
    candidates[j] = tmp;
  }

  const first = candidates[0];
  const second = candidates[1] ?? candidates[0];

  const node1 = toDialogueNode(first, company, 'intro_1', 'intro_2');
  const node2 = toDialogueNode(second, company, 'intro_2');

  return {
    scenario: {
      id: `intro_${company.id}_${first.id}_${second.id}`,
      title: `${company.name} — Day 1 Intro`,
      startNodeId: 'intro_1',
      nodes: {
        intro_1: node1,
        intro_2: node2,
      },
    },
    pickedIds: [first.id, second.id],
  };
}
