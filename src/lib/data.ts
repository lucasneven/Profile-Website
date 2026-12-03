// All the site's text lives here. Edit this file to update content.
// Icons are names from src/lib/icons.ts.
import type { IconName } from "./icons";

export const profile = {
  name: "Lucas Neven",
  role: "Student builder", // small line above the name in the hero
  tagline: "I like building things.",
  location: "Los Angeles, CA", // shown after the tagline in the hero
  school: "Junior at Malibu High, CS at Santa Monica College.",
  email: "lucashneven@gmail.com",
  about:
    "Hey, I'm Lucas, a junior at Malibu High. I like building things, like robots and software. When I'm not doing schoolwork or building, I'm bouldering or lifting.",
};

export const navLinks = [
  { name: "About", link: "#about" },
  { name: "Experience", link: "#experience" },
  { name: "Projects", link: "#projects" },
  { name: "Leadership", link: "#leadership" },
  { name: "Skills", link: "#skills" },
  { name: "Interests", link: "#interests" },
];

// Numbers count up when the row scrolls into view; text values (like "ASB VP") just show.
export const stats = [
  { value: "4.0", label: "Unweighted GPA" },
  { value: "ASB VP", label: "Malibu High" },
  { value: "2", label: "Internships" },
];

// Round icon buttons in the hero, next to the email button.
// To show one, paste its full profile link between the quotes, e.g.
// href: "https://github.com/your-username". Entries left empty stay hidden.
export const socials: { name: string; icon: "github" | "instagram" | "x"; href: string }[] = [
  { name: "GitHub", icon: "github", href: "" },
  { name: "Instagram", icon: "instagram", href: "" },
  { name: "X", icon: "x", href: "" },
];

// The timeline, oldest first: each entry led to the next one.
// status is the small tag next to the role, e.g. "Past" or "Current".
export const experience = [
  {
    title: "Kosik Lab",
    role: "Research Intern",
    org: "Kosik Lab, UC Santa Barbara",
    date: "2026 · Professor Kenneth Kosik · brain organoid research",
    status: "Past",
    text: "Helped build the lab's workflow web app: the front end, job tracking (like organoid feeding), and antibody management and tracking, which the lab relies on. The app's owner is now turning it into a startup for UCSB's New Venture Competition.",
  },
  {
    title: "Wilkinson",
    role: "Intern",
    org: "Wilkinson Global Asset Management",
    date: "August 2026",
    status: "Past",
    text: "The skills I learned at the Kosik Lab made this internship possible. I mapped how the Operations and Client Services teams work, then started an internal workflow project based on it.",
  },
  {
    title: "Startup Team",
    role: "Founder & President",
    org: "Software Startup Team, Malibu High School",
    date: "2026 to present",
    status: "Current",
    text: "After Wilkinson, I wanted to teach people how to code properly with AI, so I started a software development team at my school. Students learn git and AI-assisted development and ship real software.",
  },
];

// Photos and screenshots: `photo` is the file's name in src/assets/photos/ (see
// src/lib/photos.ts). Drop in a file with that name and the card shows it on its own;
// until then the card shows its icon. photoAlt describes it for screen readers, and
// photoPosition ("x% y%") keeps the subject in frame when the card crops it.
type Photo = { photo?: string; photoAlt?: string; photoPosition?: string };

// Projects are a stack of folders: the first one starts on top, and each click
// brings the next one forward. Screenshots crop to about 16:10. Only use real ones.
type Project = Photo & {
  tag: string;
  title: string;
  text: string;
  stack?: string;
  icon: IconName;
};

export const projects: Project[] = [
  {
    tag: "Built · Web app",
    title: "Stackd",
    text: "I built a financial literacy app: Duolingo-style bite-size lessons with streaks and XP, an AI money coach, and a paid subscription.",
    stack: "React · Supabase · Stripe",
    icon: "layers",
    photo: "stackd",
    photoAlt: "Stackd's landing page: learn credit in 5 minutes a day, next to a simulated credit score card",
  },
  {
    tag: "Built · Automation",
    title: "ButterBot",
    text: "I built a Telegram bot, run on a Mac mini, that sent me a daily brief: the moves in my holdings plus the market news that mattered.",
    stack: "Python · Telegram · cron",
    icon: "bot",
    photo: "butterbot",
    photoAlt: "A ButterBot daily brief in Telegram: portfolio holds, this week's earnings, and a play of the day",
  },
  {
    tag: "You're looking at it",
    title: "This website",
    text: "Built with Claude Code.",
    stack: "Next.js · Tailwind · Aceternity UI",
    icon: "code",
    photo: "this-website",
    photoAlt: "Screenshot of the top of this website: Hi, I'm Lucas Neven, next to my portrait",
  },
  {
    tag: "Past · Helped build",
    title: "Kosik Lab Workflow App",
    text: "Order handling and job tracking for a UCSB neuroscience lab. As an intern I helped build the front end, job tracking (like organoid feeding), and antibody management and tracking. Its owner is now turning it into a startup.",
    icon: "flask",
    photo: "kosik",
    photoAlt: "The lab app's antibody inventory: vials left, low-stock flags, and where each antibody is stored",
  },
  {
    tag: "Built · E-commerce",
    title: "Spirit of the Forest",
    text: "I built the Shopify store for a wellness and essential oil brand, sourced in partnership with an Amazon community.",
    stack: "Shopify",
    icon: "droplet",
    photo: "spirit-of-the-forest",
    photoAlt: "The Spirit of the Forest logo: a leaf inside an oil drop, with the tagline Sacred Botanical Oils",
  },
];

type Card = Photo & { icon: IconName; title: string; sub?: string; text: string };

// Each row opens into a card with the text (and its photo or video, once added).
export const leadership: Card[] = [
  {
    icon: "landmark",
    title: "ASB Vice President",
    sub: "Malibu High School",
    text: "I manage all of the school's clubs: I keep track of each one and its spending, and work closely with every club president.",
    photo: "asb",
  },
  {
    icon: "rocket",
    title: "Founder & President",
    sub: "Software Startup Team",
    text: "I teach students git and AI-assisted development so they ship real software. We've run our first build sprint and demo day, and we're planning to compete in Next Big Thing LA.",
    photo: "startup-team",
  },
  {
    icon: "mountain",
    title: "Co-founder",
    sub: "Body Improvement Club",
    text: "I run group lifts, teach beginners form and programming, and organize climbing trips.",
  },
  {
    icon: "waves",
    title: "Commission Member",
    sub: "Harry Barovsky Memorial Youth Commission, City of Malibu",
    text: "I advise the city council, plan youth events, and do community service.",
  },
  {
    icon: "newspaper",
    title: "Website Editor",
    sub: "Journalism · Malibu High School",
    text: "I run the content stream on our journalism site and publish all of the articles.",
    photo: "journalism",
  },
  {
    icon: "bot",
    title: "Robotics",
    sub: "Builder · Malibu High School",
    text: "I'm a builder on our VEX tournament team and put in the most hours of anyone; I'm on track to lead it next year. I also built a marble sorter in RobotC.",
    photo: "robotics", // a short robotics.mp4 works here too
    photoAlt: "Our VEX robot at a tournament",
    photoPosition: "50% 45%",
  },
  { icon: "trophy", title: "Former Varsity Athlete", sub: "Track · Football · Tennis", text: "Competed on three varsity teams." },
];

export const skillGroups = [
  { title: "Languages", items: ["Python", "JavaScript", "C"] },
  { title: "Backend & services", items: ["Supabase", "Stripe", "Vercel", "AWS (S3, Glacier)", "Windows Server"] },
  { title: "AI dev tools", items: ["Claude Code", "Lovable", "Custom Claude Code skills & agents"] },
  { title: "Other", items: ["git", "Shopify"] },
];

export const coursework = [
  "Santa Monica College (college credit): CS87A Python Programming, CS79A Cloud Computing",
  "Planned at SMC: CS 52, CS 20A, Multivariable Calc, Linear Algebra, Micro & Macro Econ",
  "Malibu High, junior year: AP Calc BC, AP Physics 1, AP U.S. History, AP English Language, Journalism, ASB",
  "Sophomore year: AP World History, Honors Chemistry, Honors Precalc/Calc, Honors English, Engineering, Spanish 3",
];

// The photo carousel. It slides along on its own and holds still while you hover or
// press it. Photos crop to tall cards (about 3:4); set photoPosition to keep you in
// frame. caption is a small line under the text, for what's in the photo.
// benchPress is in lb: the Gym card shows it on a barbell loaded with matching plates.
type Interest = Card & { caption?: string; benchPress?: number };

export const interests: Interest[] = [
  {
    icon: "snowflake",
    title: "Snowboarding",
    text: "I ride black runs and hit the terrain park at Mammoth.",
    photo: "snowboarding",
    photoAlt: "Lucas snowboarding at night",
    photoPosition: "50% 60%",
  },
  {
    icon: "mountain",
    title: "Rock climbing",
    text: "I climb every week and boulder around V3–V5.",
    photo: "climbing",
    photoAlt: "Lucas bouldering at a climbing gym",
    photoPosition: "50% 48%",
  },
  {
    icon: "footprints",
    title: "Hiking",
    text: "I hike the trails around Malibu. My favorite is Punch Bowls.",
    caption: "At Topanga Point",
    photo: "hiking",
    photoAlt: "Lucas at Topanga Point overlooking the Santa Monica Mountains",
    photoPosition: "38% 75%",
  },
  {
    icon: "dumbbell",
    title: "Gym",
    text: "I lift on a weekly split.",
    benchPress: 185,
    photo: "gym",
    photoAlt: "Lucas taking a mirror selfie in the gym locker room",
    photoPosition: "50% 20%", // head to knees in the tall card
  },
  {
    icon: "car",
    title: "Cars",
    text: "I drive an Audi RS3. My favorite road is Angeles Crest Highway.",
    photo: "rs3",
    photoAlt: "Lucas's dark grey Audi RS3 at night",
    photoPosition: "10% 50%", // keeps the grille, headlight and front wheel in the tall card
  },
  {
    icon: "plane",
    title: "Travel",
    text: "I love to travel. The photo up top is from Paris.",
    photo: "travel",
    photoAlt: "The candlelit altar and sculptures inside a church in Paris, shot on film",
    photoPosition: "50% 75%", // keeps the lit altar, trims the dark dome
  },
  {
    icon: "flame",
    title: "Burning Man",
    text: "I'm a Burning Man regular.",
    caption: "With John Summit at Burning Man",
    photo: "burning-man",
    photoAlt: "Lucas with John Summit at Burning Man",
    photoPosition: "64% 50%",
  },
  {
    icon: "trendingUp",
    title: "Investing",
    text: "I manage my own portfolio: long-term holds in tech and AI semiconductor stocks.",
    photo: "investing", // share counts are blurred in the screenshot on purpose
    photoAlt: "Some of Lucas's positions: AMD, DGXX, LUNR, MSFT, MU, NOK and NVDA with the day's moves",
  },
];

export const nextUp =
  "Summer 2027: I'm planning to apply to Summer Discovery at UC Berkeley, leaning toward its Engineering & Robotics Academy. Then CS and entrepreneurship in college, aiming for Stanford, UC Berkeley (especially its M.E.T. program), and UCLA.";
