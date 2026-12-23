export const links = {
  email: "nayyelin365.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/nay-ye-lin-meter-5a79261a7/",
  github: "https://github.com/nayyelin365",
  medium: "https://medium.com/@nayye5154",
  /** Swap for a Google Drive link if you prefer; the PDF is also in /public. */
  cv: "/Nay-Ye-Lin-CV.pdf",
};

export type App = {
  id: string;
  name: string;
  icon: string;
  /** Install band shown on the Google Play listing (checked Dec 2026). */
  downloads?: string;
  text: string;
  play?: string;
  appStore?: string;
};

const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;

export const apps: App[] = [
  {
    id: "ballone",
    name: "Ballone Star",
    icon: "ballone-icon.jpg",
    downloads: "100K+",
    text: "Football for Myanmar fans: fixtures, live scores, highlights, line-ups and statistics across Europe's top five leagues, cups and internationals. Readers follow the news and predict results to win prizes.",
    play: play("com.htut_media.ballonestar"),
    appStore: "https://apps.apple.com/us/app/ballone-star/id6443654262",
  },
  {
    id: "dhamma",
    name: "Htut Dhamma Puzar",
    icon: "dhamma-icon.jpg",
    downloads: "100K+",
    text: "Daily worship in Pali and Myanmar, with manual and digital prayer-bead counting and a daily alarm.",
    play: play("com.htutmedia.dhamma"),
    appStore: "https://apps.apple.com/us/app/htut-dhamma-puzar/id1577783413",
  },
  {
    id: "nansan",
    name: "Nan San Japanese Book Shop",
    icon: "nansan-icon.jpg",
    downloads: "10K+",
    text: "Japanese course books for students, with the audio tracks and PDFs for each subject ready to download.",
    play: play("com.nansanjapanese.bookshop"),
    appStore: "https://apps.apple.com/us/app/nan-san-japanese-book-shop/id6761300746",
  },
  {
    id: "yoga",
    name: "Yoga Master",
    icon: "yoga-icon.jpg",
    downloads: "5K+",
    text: "Guided yoga lessons from beginner to advanced, with progress tracking and health news.",
    play: play(
      "com.htut.yoga.master.myanmar.health.flexibility.skills.meditation.weight.loss.back.pain.relief",
    ),
    appStore: "https://apps.apple.com/us/app/yoga-myanmar/id6452721549",
  },
  {
    id: "nayla",
    name: "NayLa",
    icon: "nayla-icon.jpg",
    text: "A Myanmar 100-year calendar with tarot, numerology, zodiac readings and astrologers who answer questions.",
    appStore: "https://apps.apple.com/us/app/nayla-akharpay/id6463712281",
  },
  {
    id: "vvip9",
    name: "Smart Profile (VVIP9)",
    icon: "vvip9-icon.jpg",
    text: "A digital business card. Tap an NFC card or scan a QR code to share contacts, social links, files and video.",
    play: play("com.htut.vvip9_digital_business_card_nfc_smart_profile_share_everything"),
  },
  {
    id: "zoolda",
    name: "Zoolda",
    icon: "zoolda-icon.png",
    text: "A Korean group-diet app (같이줄다) where friends lose weight together with expert coaching. I integrated the Google Fit API to track health metrics, and built personalised doctor coaching, group creation and interactive lectures.",
    play: play("kr.co.zoolda.dhb9"),
  },
  {
    id: "star",
    name: "Star Channel",
    icon: "star-icon.jpg",
    downloads: "100K+",
    text: "Video, articles and news in one place, from health, history and education to sport, games and DIY.",
    play: play(
      "com.htut.starchannel.tv.myanmar.movie.music.celebrity.news.sport.baydin.mahar.mtv.game.love.history",
    ),
    appStore: "https://apps.apple.com/us/app/star-channel/id1607956479",
  },
];

export type Link = { label: string; href: string; ariaLabel?: string };

export type CaseStudy = {
  id: string;
  name: string;
  /** Square app icon, or a wide wordmark shown on a white chip. */
  logo: { src: string; wide?: boolean };
  summary: string;
  facts: { label: string; value: string }[];
  sections: { title: string; text: string }[];
  links: Link[];
};

const ballone = apps[0];

/** Facts from Nay Ye Lin, December 2026. */
export const balloneStudy: CaseStudy = {
  id: ballone.id,
  name: ballone.name,
  logo: { src: `/apps/${ballone.icon}` },
  summary:
    "A football app for Myanmar fans with fixtures, live scores, highlights, line-ups and statistics. I led its move from native code to Flutter, and that move brought it to iOS.",
  facts: [
    { label: "Role", value: "Mobile lead, from the start" },
    { label: "Team", value: "2 mobile developers, 2 backend developers" },
    { label: "Stack", value: "Flutter, Bloc, WebSocket, REST, Firebase Cloud Messaging" },
    { label: "Reach", value: "100K+ downloads, Android and iOS" },
  ],
  sections: [
    {
      title: "From native to Flutter in a month",
      text: "I rewrote the native app in Flutter in one month and redesigned it with a glass-style interface along the way. With one codebase we could release on iOS, which the native app never reached.",
    },
    {
      title: "Live match data",
      text: "Scores and match events arrive over WebSocket, everything else over the REST API, and Bloc keeps each screen in step. Firebase Cloud Messaging sends a push notification for every event in a match.",
    },
    {
      title: "The hardest part: dense, live screens",
      text: "Live standings, the live ticker, line-ups and knockout tables each pack a lot of data onto a phone screen and keep changing while the match is played.",
    },
  ],
  links: [
    { label: "Google Play", href: ballone.play!, ariaLabel: "Ballone Star on Google Play" },
    { label: "App Store", href: ballone.appStore!, ariaLabel: "Ballone Star on App Store" },
  ],
};

/**
 * The FlavorHub kitchen app is not on the app stores: it is installed on the
 * restaurant's own devices for staff. The link goes to the client's website,
 * which is not my work.
 */
export const flavorhubStudy: CaseStudy = {
  id: "flavorhub",
  name: "FlavorHub Kitchen",
  logo: { src: "/apps/flavorhub-logo.svg", wide: true },
  summary:
    "A restaurant operating system for kitchen staff and managers: a live order board, refunds, menus and food labels, printing and staff attendance. It isn’t on the app stores; it’s installed on the restaurant’s own devices for staff.",
  facts: [
    { label: "Role", value: "Flutter developer, freelance" },
    { label: "Since", value: "October 2025" },
    { label: "Stack", value: "Flutter, Riverpod, Retrofit, Freezed, GoRouter, Pusher" },
    { label: "Used by", value: "Kitchen staff and managers" },
  ],
  sections: [
    {
      title: "A live kitchen board",
      text: "Orders arrive in real time over Pusher, with sound alerts, and move from pending to prep, ready and complete. Refunds and replacements are logged per item with who approved them, and managers approve by scanning a QR code.",
    },
    {
      title: "One print layer for every printer",
      text: "Receipts, kitchen chits and food labels print on Zebra, Star and ESC/POS printers over Ethernet, Bluetooth and USB. Zebra gets ZPL commands; the others get Flutter layouts drawn as bitmaps. Kitchens keep the printers they already own.",
    },
    {
      title: "Face-scan attendance and a shift timeline",
      text: "Staff register and clock in by face through one consent, capture and result flow, and the backend does the matching. Managers plan shifts on a custom 24-hour timeline that handles overnight shifts.",
    },
  ],
  links: [{ label: "About FlavorHub", href: "https://goflavorhub.up.railway.app/" }],
};

export type ClientApp = { name: string; text: string; url: string };

/**
 * Mobile apps in development for outsourcing clients. The links go to the
 * clients' own websites, which are not my work.
 */
export const clientApps: ClientApp[] = [
  {
    name: "Merriday",
    text: "The mobile app for a New York City sublet marketplace, where renters browse listings, tour, sign and pay in one place.",
    url: "https://merriday-frontend.up.railway.app/en",
  },
];

export const jobs = [
  {
    when: "2026 – now",
    role: "Senior Flutter Developer",
    where: "HTUT, remote from Bangkok",
    text: "Back with the team where I spent four years, now working remotely.",
  },
  {
    when: "Feb 2025 – now",
    role: "Freelance Flutter Developer",
    where: "Bangkok",
    text: "Currently building the mobile apps for Merriday and FlavorHub. I design, build and deploy Android, iOS and Flutter web apps for clients, from first requirements to release. Backends run on Firebase or AWS (Lambda with Python, DynamoDB, Cognito, S3, CloudFront), with CI/CD and tests.",
  },
  {
    when: "Aug 2024 – Feb 2025",
    role: "Flutter Developer",
    where: "LeanCommerce, remote",
    text: "Built AI-powered mobile and web apps for healthcare, trading and search, using the ChatGPT and Upstage APIs with custom prompt design. Riverpod, a features-first structure and automated tests.",
  },
  {
    when: "Feb – Jul 2024",
    role: "Flutter Developer",
    where: "Fluttera, Chiang Mai",
    text: "Connected mobile apps to the company's IoT devices and turned their live data into charts, over REST APIs and Firebase. Generated PDF reports of test results and user data.",
  },
  {
    when: "2020 – 2024",
    role: "Senior Flutter Developer",
    where: "HTUT, Yangon",
    text: "Joined as a junior and grew into the lead role. Led the move of every native app to Flutter, and guided junior developers by planning and dividing the work in Jira and Figma.",
  },
  {
    when: "2019 – 2020",
    role: "Junior Android Developer",
    where: "360ed, Yangon",
    text: "Started as an intern, then built internal tools and maintained production apps in Java and Kotlin, working with MVC, MVP and MVVM.",
  },
];

export const skills = [
  {
    title: "Flutter",
    items: [
      "Riverpod, Bloc, Cubit, Provider",
      "Clean architecture",
      "Hive, Sqflite, Isar",
      "REST with Dio and Http",
      "Payment gateways",
      "Google Maps",
      "Push notifications",
      "Localization and flavors",
      "Flutter web",
      "Animation, responsive and adaptive UI",
      "Unit testing and debugging",
    ],
  },
  {
    title: "Cloud and backend",
    items: [
      "Firebase Auth, Firestore, Functions, Messaging",
      "AWS Lambda, API Gateway, DynamoDB",
      "AWS EC2, S3, CloudFront",
      "AWS Cognito, Amplify",
      "PHP, MySQL",
      "CI/CD",
    ],
  },
  {
    title: "Languages and tools",
    items: [
      "Dart, Kotlin, Java",
      "OOP, SOLID, design patterns",
      "Algorithms and data structures",
      "Git, GitHub, GitLab",
      "Postman, Figma",
      "Jira, Trello, Slack",
    ],
  },
];

export type Credential = { title: string; detail?: string };

export const languages: Credential[] = [{ title: "Myanmar" }, { title: "English" }];

export const education: Credential[] = [
  { title: "Bachelor of Design", detail: "University of Computer Studies, Monywa, 2014–2020" },
  { title: "English Program", detail: "UMK English Language School, 2022–2023" },
];

export const certificates: Credential[] = [
  { title: "AWS Technical Essentials", detail: "AWS" },
  { title: "ChatGPT Prompt Engineering", detail: "DeepLearning.AI" },
  { title: "Agile with Atlassian Jira", detail: "Coursera, Jul 2024" },
  { title: "Complete Flutter Foundation", detail: "CodeWithAndrea, Feb 2024" },
  { title: "Dart Foundation", detail: "CodeWithAndrea, Dec 2023" },
];

export type Stat = { value: string; suffix?: string; label: string };

/** The summary bar under the hero. Keep every number checkable. */
export const stats: Stat[] = [
  { value: "6", suffix: "+", label: "Years building mobile apps" },
  { value: "100K", suffix: "+", label: "Downloads on each of three apps" },
  { value: "10", suffix: "+", label: "Apps built for Android and iOS" },
  { value: "1", suffix: " month", label: "Ballone Star, native to Flutter" },
];
