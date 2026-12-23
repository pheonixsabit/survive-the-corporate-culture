import type {
  CompanyCultureTier,
  CompanyProfile,
  CompanySector,
  DialogueNode,
  Scenario,
} from '../types/game';

function buildStandardIntro(
  companyName: string,
  location: string,
  department: string,
  welcomeLine: string,
  bossLine: string
): DialogueNode[] {
  return [
    {
      id: 'intro_1',
      speaker: 'hr',
      speakerName: 'Nusrat Apa',
      speakerRole: 'HR & People Lead',
      context: 'office',
      weather: 'sunny',
      text: `Welcome to ${companyName}, ${location}! You are joining ${department}. ${welcomeLine}`,
      choices: [
        {
          id: 'c_intro_1a',
          label: '“Ready to give 110% from Day 1, Apa!”',
          effects: { bossFavor: 5 },
          nextNodeId: 'intro_2',
          replyText: 'Ekdom ready achhi, Apa!',
          xpReward: 5,
        },
        {
          id: 'c_intro_1b',
          label: '“Excited to meet the team & settle in!”',
          effects: { politics: 5 },
          nextNodeId: 'intro_2',
          replyText: 'Floor-ta bujhe nilei kaaj shuru korbo, Apa.',
          xpReward: 5,
        },
      ],
    },
    {
      id: 'intro_2',
      speaker: 'boss',
      speakerName: 'Kamrul Sir',
      speakerRole: 'Department Head',
      context: 'office',
      weather: 'sunny',
      text: bossLine,
      choices: [
        {
          id: 'c_intro_2a',
          label: '“Understood Sir! Early submissions only!”',
          effects: { bossFavor: 5 },
          replyText: 'Ji Sir! 6 PM-er agei sob submit korbo!',
          xpReward: 5,
        },
        {
          id: 'c_intro_2b',
          label: '“Got it Sir, heading to my desk now.”',
          effects: { sanity: 5 },
          replyText: 'Shuru korchhi Sir!',
          xpReward: 5,
        },
      ],
    },
  ];
}

function makeCompany(
  id: string,
  name: string,
  location: string,
  department: string,
  sector: CompanySector,
  tagline: string,
  welcomeLine: string,
  bossLine: string,
  cultureTier: CompanyCultureTier = 'normal'
): CompanyProfile {
  return {
    id,
    name,
    location,
    department,
    sector,
    cultureTier,
    tagline,
    introNodes: buildStandardIntro(name, location, department, welcomeLine, bossLine),
  };
}

export const COMPANIES: CompanyProfile[] = [
  // 1. Government (5)
  makeCompany(
    'co_gov_power',
    'Bijli Bhaban Power Authority',
    'Motijheel',
    'Grid & Load-Shedding Ops',
    'Government',
    '3-hour file approvals, tea breaks, and "sub-station trip" memos.',
    'Every file needs three red-ink signatures and a peon dispatch.',
    'Clear your substation memos before 6 PM—after that the generator shuts off!'
  ),
  makeCompany(
    'co_gov_water',
    'Pani Supply & Drainage Board',
    'Kawran Bazar',
    'Monsoon Pump & Billing',
    'Government',
    'Knee-deep monsoon complaints, pump tenders, and slow biometric queues.',
    'Paperwork moves carefully here—never lose a yellow docket.',
    'Finish the pump-house reports before 6 PM or face the evening inquiry!'
  ),
  makeCompany(
    'co_gov_tax',
    'Rajoshsho & Stamp Directorate',
    'Segunbagicha',
    'Challan & File Audit',
    'Government',
    'Dusty ledger rooms, stamp paper queues, and endless audit queries.',
    'Keep every challan carbon copy intact—auditors check margins.',
    'Submit your tax dockets before 6 PM so the vault can lock on time!'
  ),
  makeCompany(
    'co_gov_landline',
    'Tar & Landline Nigam',
    'Gulistan',
    'Copper Line & Trunk Ops',
    'Government',
    'Rotary-era bureaucracy, cable tenders, and 4 PM singara meetings.',
    'Our legacy exchange runs on patience and Rafiq Mama’s doodh cha.',
    'Clear the line-fault tickets before 6 PM—do not leave files pending!'
  ),
  makeCompany(
    'co_gov_metro',
    'Dhaka Flyover & Rail Authority',
    'Agargaon',
    'Metro & Signal Control',
    'Government',
    'Ribbon-cutting prep, VIP site walks, and traffic diversion charts.',
    'High-visibility projects mean sudden inspection calls at any hour.',
    'Wrap up your progress sheets before 6 PM before the ministry review!'
  ),

  // 2. Bank (5)
  makeCompany(
    'co_twintulip_bank',
    'TwinTulip Commercial Bank',
    'Motijheel',
    'Corporate Credit & Ops',
    'Bank',
    'Fast-booth queues, 400-page loan files, and Motijheel gridlock.',
    'Formal ties and three-signature vouchers are non-negotiable here.',
    'Clear credit files before 6 PM and watch out for 5:45 PM MD audit twists!'
  ),
  makeCompany(
    'co_goldcoin_bank',
    'GoldenTaka State Bank',
    'Dilkhusha',
    'Treasury & Voucher Clearing',
    'Bank',
    'Giant ledgers, cash-counter pressure, and 6 PM reconciliation.',
    'Not a single paisa can be off when the daily clearing bell rings.',
    'Balance your clearing sheets before 6 PM—late errors cost Sanity!'
  ),
  makeCompany(
    'co_easternstar_bank',
    'EasternStar Mercantile Bank',
    'Gulshan Avenue',
    'Priority Banking & Cards',
    'Bank',
    'VIP lounge clients, credit-card targets, and polished blazers.',
    'High-net-worth clients expect instant replies and spotless manners.',
    'Close your card-approval queue before 6 PM to earn my favor!'
  ),
  makeCompany(
    'co_bengalcrest_bank',
    'BengalCrest Islamic Bank',
    'Paltan',
    'Mudaraba & Trade Finance',
    'Bank',
    'LC documentation, import bills, and strict compliance audits.',
    'Every trade-finance LC must pass Sharia & audit checks cleanly.',
    'Submit your LC drafts before 6 PM before foreign correspondent banks close!'
  ),
  makeCompany(
    'co_shonar_bank',
    'ShonarBangla Trust Bank',
    'Banani',
    'SME Loan & Recovery',
    'Bank',
    'Monthly recovery targets, field visits, and 11 PM Excel trackers.',
    'Recovery ratios are reviewed every morning at 9:05 AM sharp.',
    'Log your SME borrower calls before 6 PM or stay back for the review!'
  ),

  // 3. NBFI (5)
  makeCompany(
    'co_pinkbird_paytech',
    'PinkBird PayTech Ltd.',
    'Gulshan-1',
    'Product & FinTech Ops',
    'NBFI',
    'Pink-app cash-out sprints, 16°C AC, and 11:30 PM "Eid server hotfixes".',
    'Biometric punch is 9:00 AM sharp, and our cash-out server alerts never sleep.',
    'Finish your FinTech ops tickets BEFORE 6:00 PM if you want my favor!'
  ),
  makeCompany(
    'co_orangewallet_fin',
    'OrangeWallet Digital Finance',
    'Banani',
    'Merchant QR & Cash-In Ops',
    'NBFI',
    'QR onboarding drives, cashback promos, and weekend campaign launches.',
    'Merchant growth targets double every quarter—keep your phone charged.',
    'Clear merchant disputes before 6 PM so evening settlement runs smoothly!'
  ),
  makeCompany(
    'co_dhakalease_nbfi',
    'DhakaLease & Capital PLC',
    'Kawran Bazar',
    'Auto Loan & Leasing',
    'NBFI',
    'Showroom tie-ups, EMI schedules, and aggressive monthly disbursements.',
    'Every car lease file needs rapid verification before showroom closing.',
    'Approve your lease dockets before 6 PM to keep dealers happy!'
  ),
  makeCompany(
    'co_crescent_finance',
    'Crescent Housing Finance',
    'Dhanmondi',
    'Home Mortgage & Appraisal',
    'NBFI',
    'Apartment deed checks, RAJUK maps, and endless legal vetting.',
    'One missing land-mutation paper can stall a deal for weeks.',
    'Finish property appraisals before 6 PM—late work drains your energy!'
  ),
  makeCompany(
    'co_delta_invest',
    'DeltaPrime Micro & SME Finance',
    'Mohakhali',
    'Field Recovery & Risk',
    'NBFI',
    'Risk dashboards, portfolio-at-risk calls, and Friday spreadsheets.',
    'Risk numbers are tracked live—never miss a senior desk alert.',
    'Submit your risk summaries before 6 PM before the MD checks the sheet!'
  ),

  // 4. Software (5 — including 1 HEAVEN culture)
  {
    id: 'co_chayapoth_heaven',
    name: 'Chayapoth Software Ltd.',
    location: 'Uttara Sector-11',
    department: 'Full-Stack & DevOps',
    sector: 'Software',
    cultureTier: 'heaven',
    tagline: 'HEAVEN CULTURE: Free home-cooked lunch, 5 PM sharp log-off, supportive mentors!',
    introNodes: [
      {
        id: 'intro_1',
        speaker: 'hr',
        speakerName: 'Nusrat Apa',
        speakerRole: 'People Happiness Lead',
        context: 'office',
        weather: 'sunny',
        text: 'Welcome to Chayapoth Software Ltd., Uttara! No micromanagement here—enjoy free home-style lunch, ergonomic chairs, and extra daily health recovery!',
        choices: [
          {
            id: 'c_intro_1a',
            label: '“Is this real life in Dhaka corporate?! Love it!”',
            effects: { sanity: 10, bossFavor: 5 },
            nextNodeId: 'intro_2',
            replyText: 'Free lunch ar supportive team? Dream job, Apa!',
            xpReward: 5,
          },
          {
            id: 'c_intro_1b',
            label: '“Excited to build great software in peace!”',
            effects: { sanity: 10, politics: 5 },
            nextNodeId: 'intro_2',
            replyText: 'Calm mind-e best code ship korbo, Apa!',
            xpReward: 5,
          },
        ],
      },
      {
        id: 'intro_2',
        speaker: 'boss',
        speakerName: 'Kamrul Sir',
        speakerRole: 'Engineering Mentor',
        context: 'office',
        weather: 'sunny',
        text: 'Take your time, ask questions anytime, and try to wrap up tasks before 6 PM so you can go home to your family on time!',
        choices: [
          {
            id: 'c_intro_2a',
            label: '“Thank you Sir! Best boss ever!”',
            effects: { bossFavor: 10, sanity: 5 },
            replyText: 'Apnar moto mentor sob office-e thaka uchit, Sir!',
            xpReward: 5,
          },
          {
            id: 'c_intro_2b',
            label: '“Let’s have a great Day 1!”',
            effects: { sanity: 10 },
            replyText: 'Shuru korchhi Sir!',
            xpReward: 5,
          },
        ],
      },
    ],
  },
  makeCompany(
    'co_codestation_42',
    'CodeStation 42 Ltd.',
    'Mohakhali DOHS',
    'Enterprise Outsourcing',
    'Software',
    'US-timezone standups, Jira tickets, and 10 PM client demos.',
    'Our US clients wake up at 6 PM—keep your Slack notifications ready.',
    'Clear your sprint tickets before 6 PM before the US standup starts!'
  ),
  makeCompany(
    'co_tigerbyte_labs',
    'TigerByte AI & Cloud',
    'Gulshan-2',
    'Backend & Microservices',
    'Software',
    'Docker builds, AWS bills, and "just add ChatGPT to it" pitches.',
    'Management loves buzzwords—ship fast and keep production green.',
    'Deploy your pull requests before 6 PM or stay for evening debugging!'
  ),
  makeCompany(
    'co_rickshaw_apps',
    'RickshawTech Mobile Labs',
    'Dhanmondi 27',
    'Flutter & UI/UX',
    'Software',
    'Pixel-perfect Figma specs, beanbags, and sudden scope creep.',
    'Clients change button colors three times a day—stay flexible.',
    'Finish your mobile screens before 6 PM before the next client revision!'
  ),
  makeCompany(
    'co_bazarstack_erp',
    'BazarStack ERP Solutions',
    'Mirpur DOHS',
    'Garments ERP & Support',
    'Software',
    'Factory floor deployments, SQL hotfixes, and urgent support calls.',
    'When a garment factory payroll freezes, everyone jumps on deck.',
    'Close your ERP support tickets before 6 PM to protect your sanity!'
  ),

  // 5. Vendor (5)
  makeCompany(
    'co_silicon_bhaban',
    'SiliconBhaban IT Hardware',
    'Elephant Road',
    'Corporate Laptop & Toner Supply',
    'Vendor',
    'Tender quotations, warranty claims, and urgent toner deliveries.',
    'Corporate clients want laptops delivered yesterday with 60-day credit.',
    'Clear your hardware quotations before 6 PM so vans can dispatch!'
  ),
  makeCompany(
    'co_kagoz_supplies',
    'Kagoz & Clip Office Mart',
    'Fakirapool',
    'Stationery & Tender Printing',
    'Vendor',
    'A4 ream cartons, spiral binding rushes, and government tender bids.',
    'Print deadlines never wait—one typo means reprinting 500 booklets.',
    'Approve your print proofs before 6 PM before the presses shut down!'
  ),
  makeCompany(
    'co_shahi_catering',
    'Shahi Dawat Corporate Catering',
    'Badda',
    'Boardroom Kacchi & Iftar Ops',
    'Vendor',
    'AGM lunch boxes, VIP kacchi trays, and 12:55 PM delivery panics.',
    'If the boardroom lunch is 5 minutes late, the client cancels the contract.',
    'Lock in tomorrow’s catering orders before 6 PM without fail!'
  ),
  makeCompany(
    'co_fastbox_courier',
    'FastBox Parcel & Logistics',
    'Tejgaon',
    'Same-Day Document Dispatch',
    'Vendor',
    'Rider tracking, COD reconciliation, and monsoon delivery delays.',
    'Every missing bank cheque envelope triggers an immediate escalation.',
    'Reconcile your dispatch manifests before 6 PM before riders return!'
  ),
  makeCompany(
    'co_rangdhanu_brand',
    'Rangdhanu Print & Branding',
    'Katabon',
    'Event Booths & Roll-Up Banners',
    'Vendor',
    'Overnight stall setups, flex banners, and "make the font pop".',
    'Trade-fair mornings start at 6 AM—prep everything the night before.',
    'Sign off on booth artworks before 6 PM to avoid overnight reprints!'
  ),

  // 6. Conglomerate (5 — including 1 HELL culture)
  makeCompany(
    'co_freshriver_group',
    'FreshRiver Group of Industries',
    'Tejgaon I/A',
    'Supply Chain & Procurement',
    'Conglomerate',
    'Super-Fresh bottled water, atta challans, and traditional corporate respect.',
    'Here we value discipline, proper "Sir/Apa" etiquette, and zero errors.',
    'Clear vendor challans before 6:00 PM so trucks can leave Tejgaon on time!'
  ),
  makeCompany(
    'co_villagephone_net',
    'VillagePhone Network Ltd.',
    'Bashundhara Glass-House',
    'Enterprise Sales & Retention',
    'Conglomerate',
    'Blue-flower SIM targets, KPI dashboards, and 90-day notice policies.',
    'Enterprise Sales KPIs are tracked hourly and our 90-day notice policy is strict.',
    'Pick up senior tasks, tap fast before 6 PM, and never miss a 5:45 PM call!'
  ),
  makeCompany(
    'co_yellowloom_exports',
    'YellowLoom Apparel & Exports',
    'Uttara Sector-7',
    'Merchandising & Compliance',
    'Conglomerate',
    'European buyer deadlines, retail fabric swatches, and Airport Road traffic.',
    'European buyers expect zero-error shipment sheets and spotless desks.',
    'Clear every buyer sample before 6 PM before Europe team drops a revision!'
  ),
  makeCompany(
    'co_vroomride_tech',
    'VroomRide & FoodTech Ltd.',
    'Banani Road-11',
    'Growth & Campaigns',
    'Conglomerate',
    'Red-helmet promo decks, cold brew, and "make the banner bigger".',
    'We live on promo decks, rider campaigns, and Road-11 tong breaks.',
    'Clear your promo decks before 6 PM or stay back for the 6 PM wrap-up!'
  ),
  {
    id: 'co_kironmala_hell',
    name: 'KironMala MegaGroup',
    location: 'Gulshan Circle-2',
    department: 'Chairman’s Special Taskforce',
    sector: 'Conglomerate',
    cultureTier: 'hell',
    tagline: 'HELL CULTURE: Unpaid Saturdays, 16°C freezer AC, relentless micromanagement!',
    introNodes: [
      {
        id: 'intro_1',
        speaker: 'hr',
        speakerName: 'Nusrat Apa',
        speakerRole: 'Chief Discipline Officer',
        context: 'office',
        weather: 'traffic',
        text: 'Welcome to KironMala MegaGroup! Leave is a myth, Saturdays are working days, and CCTV times your bathroom breaks. Survive if you can.',
        choices: [
          {
            id: 'c_intro_1a',
            label: '“Swallow hard: I will endure everything, Apa!”',
            effects: { sanity: -5, bossFavor: 5 },
            nextNodeId: 'intro_2',
            replyText: 'Chakri bachanor jonno sob mene nibo, Apa...',
            xpReward: 5,
          },
          {
            id: 'c_intro_1b',
            label: '“Wait—Saturdays are unpaid too?!”',
            effects: { sanity: -5, bossFavor: -5 },
            nextNodeId: 'intro_2',
            replyText: 'Ekhane toh dekhi pura torture chamber!',
            xpReward: 5,
          },
        ],
      },
      {
        id: 'intro_2',
        speaker: 'boss',
        speakerName: 'Kamrul Sir',
        speakerRole: 'Taskforce Enforcer',
        context: 'office',
        weather: 'night',
        text: 'Desks explode FASTER here! Finish tasks before 6 PM or lose extra Sanity on overtime. Nobody leaves until I say so!',
        choices: [
          {
            id: 'c_intro_2a',
            label: '“Yes Sir! Working at 2x speed, Sir!”',
            effects: { bossFavor: 5, sanity: -5 },
            replyText: 'Bujhsi Sir, ek second-o noshto korbo na!',
            xpReward: 5,
          },
          {
            id: 'c_intro_2b',
            label: '“God help me...”',
            effects: { sanity: -5 },
            replyText: 'Bismillah bole boshlam Sir...',
            xpReward: 5,
          },
        ],
      },
    ],
  },
];

export const FIVE_PM_TWISTS: Scenario[] = [
  {
    id: 'twist_555_bag_pack',
    title: '5:55 PM Bag Pack Ambush',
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
        text: '5:55 PM! Bag guchhachho keno? MD Sir just asked for a 6:15 PM "quick alignment" on tomorrow’s KPI tracker. Stay back 45 mins?',
        choices: [
          {
            id: 'c1',
            label: 'Unpack laptop & join the 6:15 PM sync with a smile',
            effects: { sanity: -12, bossFavor: 12 },
            replyText: 'Of course Sir! Bag toh emnitei check korchhilam!',
            xpReward: 25,
          },
          {
            id: 'c2',
            label: 'Say "Bus miss korle 2 ghonta jam, Sir" & leave',
            effects: { bossFavor: -12, sanity: 8 },
            replyText: 'Sir, Kal 8:45 AM-e eshe first thing kore dibo!',
            xpReward: 15,
          },
          {
            id: 'c3',
            label: 'Snap: "Every day 6 PM surprise meeting—I quit!"',
            effects: { sanity: -20 },
            triggerEndingId: 'ending_2',
            replyText: 'Amar jibon ki office-ei sesh hobe? I resign!',
          },
        ],
      },
    },
  },
  {
    id: 'twist_545_sajid_revision',
    title: '5:45 PM "Choto Revision"',
    minRank: 0,
    startNodeId: 'n1',
    nodes: {
      n1: {
        id: 'n1',
        speaker: 'senior',
        speakerName: 'Sajid Bhaiya',
        speakerRole: 'Senior Team Lead',
        context: 'office',
        weather: 'night',
        text: 'Bhai, ekdom choto ekta kaj—5:45 PM baje, kintu client-er 18-ta slide-er color theme change korte hobe before you leave. 10 minutes lagbe!',
        choices: [
          {
            id: 'c1',
            label: 'Grind till 7:30 PM & CC Kamrul Sir on the email',
            effects: { sanity: -15, politics: 10, bossFavor: 8 },
            replyText: 'Kore dichhi Bhaiya, Boss-keo CC kore pathabo!',
            xpReward: 30,
          },
          {
            id: 'c2',
            label: 'Ask Rafiq Mama to bring cha & split the work',
            effects: { walletBdt: -100, sanity: -6, politics: 6 },
            replyText: 'Cha khaitesi ar korchhi Bhaiya, 30 mins-e sesh!',
            xpReward: 20,
          },
        ],
      },
    },
  },
  {
    id: 'twist_6pm_hr_culture',
    title: '6:00 PM "Culture Alignment"',
    minRank: 0,
    startNodeId: 'n1',
    nodes: {
      n1: {
        id: 'n1',
        speaker: 'hr',
        speakerName: 'Nusrat Apa',
        speakerRole: 'HR Manager',
        context: 'meeting',
        weather: 'night',
        text: 'Before you clock out at 6 PM—HR noticed you didn’t laugh at Kamrul Sir’s joke in the morning huddle. Let’s have a quick "culture alignment" chat.',
        choices: [
          {
            id: 'c1',
            label: 'Apologize & praise Sir’s sense of humor',
            effects: { sanity: -10, bossFavor: 10, politics: 8 },
            replyText: 'Apa, Sir-er joke-ta chinta kore pore hashi paise!',
            xpReward: 25,
          },
          {
            id: 'c2',
            label: 'Argue: "Forced laughter isn’t in my contract, Apa!"',
            effects: { politics: -18, bossFavor: -15 },
            nextNodeId: 'n2_clash',
            replyText: 'Kaaj korbo naki stand-up comedy korbo, Apa?',
            xpReward: 10,
          },
        ],
      },
      n2_clash: {
        id: 'n2_clash',
        speaker: 'boss',
        speakerName: 'Kamrul Sir',
        speakerRole: 'Department Head',
        context: 'meeting',
        weather: 'night',
        text: 'Culture fit is non-negotiable here! If you openly disrespect HR and leadership expectations, maybe this company isn’t for you.',
        choices: [
          {
            id: 'c1',
            label: 'Double down: "Your toxic culture is the problem!"',
            effects: { bossFavor: -25 },
            triggerEndingId: 'ending_11',
            replyText: 'Culture-er name-e gulaami korbo na, Sir!',
          },
          {
            id: 'c2',
            label: 'Back down & promise better team spirit tomorrow',
            effects: { sanity: -15, bossFavor: -5 },
            replyText: 'Sorry Sir, exhausted chhilam, kal theke fresh start.',
            xpReward: 20,
          },
        ],
      },
    },
  },
  {
    id: 'twist_elevator_client_call',
    title: '6:02 PM Elevator WhatsApp Call',
    minRank: 0,
    startNodeId: 'n1',
    nodes: {
      n1: {
        id: 'n1',
        speaker: 'boss',
        speakerName: 'Kamrul Sir',
        speakerRole: 'Department Head',
        context: 'whatsapp',
        weather: 'traffic',
        text: 'You’re in the elevator at 6:02 PM?! Client just called screaming about a typo on page 4! Go back up and fix it now!',
        choices: [
          {
            id: 'c1',
            label: 'Press 5th floor again & fix it in 15 mins',
            effects: { sanity: -12, bossFavor: 12 },
            replyText: 'Lift theke fire ashchhi Sir, 10 mins-e live korchhi!',
            xpReward: 25,
          },
          {
            id: 'c2',
            label: 'Fix it on your phone from a VroomRide bike',
            effects: { walletBdt: -200, sanity: -10, politics: 8 },
            replyText: 'VroomRide-e boshei Google Doc edit kore disi Sir!',
            xpReward: 25,
          },
        ],
      },
    },
  },
  {
    id: 'twist_550_chai_intel',
    title: '5:50 PM Tong-er Dokan Warning',
    minRank: 0,
    startNodeId: 'n1',
    nodes: {
      n1: {
        id: 'n1',
        speaker: 'peon',
        speakerName: 'Rafiq Mama',
        speakerRole: 'Office Peon',
        context: 'tong',
        weather: 'night',
        text: 'Mama, 5:50 baje! Kamrul Sir-er cabin-e aajke MD Sir asche—duijon mile kaaj dekhchhe. Aajke 6:15 porjonto desk-e thakle boro shunaam hobe!',
        choices: [
          {
            id: 'c1',
            label: 'Stay visibly typing till 6:20 PM & tip Mama ৳100',
            effects: { walletBdt: -100, bossFavor: 14, politics: 10, sanity: -8 },
            replyText: 'Darun intel Mama! Ei nen cha-er taka, ami 6:20 porjonto achhi.',
            xpReward: 30,
          },
          {
            id: 'c2',
            label: 'Thank Mama & head home on time to rest',
            effects: { sanity: 12, bossFavor: -4 },
            replyText: 'Thanks Mama, ajke bashay giye ghumabo.',
            xpReward: 15,
          },
        ],
      },
    },
  },
  {
    id: 'twist_6pm_rain_surge',
    title: '6:00 PM Rain & Uber 3x Surge',
    minRank: 0,
    startNodeId: 'n1',
    nodes: {
      n1: {
        id: 'n1',
        speaker: 'senior',
        speakerName: 'Sajid Bhaiya',
        speakerRole: 'Senior Team Lead',
        context: 'commute',
        weather: 'rain',
        text: '6:00 PM! Baire jhor-brishti ar Uber ৳950 dekhachhe! Kamrul Sir bollo je 6:30 PM-e ekta file sign lagbe—stay kore ৳500 conveyance claim korba?',
        choices: [
          {
            id: 'c1',
            label: 'Wait out the rain, get the sign & claim conveyance',
            effects: { walletBdt: 300, sanity: -10, bossFavor: 8 },
            replyText: 'Bristi komuk, file sign korei ber hobo Bhaiya.',
            xpReward: 25,
          },
          {
            id: 'c2',
            label: 'Pay ৳450 CNG now & protect your sanity',
            effects: { walletBdt: -450, sanity: 10 },
            replyText: 'CNG peye gesi Bhaiya, kal sokale sign korbo!',
            xpReward: 15,
          },
        ],
      },
    },
  },
];
