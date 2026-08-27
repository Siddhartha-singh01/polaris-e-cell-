export const site = {
  name: "E-Cell Polaris",
  shortName: "E-CELL",
  college: "Polaris School of Technology",
  city: "Bengaluru",
  tagline: "Don't wait to graduate.",
  motto: "Break through constants",
  promise: "Empowering entrepreneurs of tomorrow",
  description:
    "The founder club of Polaris School of Technology. Year-1 builders, real startups, Bangalore energy.",
  email: "ecell@polariscampus.com",
  phone: "+91 79480 62863",
  address: "A3 Tower, DivyaSree Technopark, EPIP Zone, Brookfield, Bengaluru 560066",
  instagram: "https://www.instagram.com/",
  linkedin: "https://www.linkedin.com/school/polaris-school-of-technology/",
  collegeUrl: "https://polariscampus.com",
} as const;

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/initiatives", label: "Initiatives" },
  { href: "/events", label: "Events" },
  { href: "/startups", label: "Startups" },
  { href: "/team", label: "Team" },
] as const;

export const stats = [
  { value: 6, suffix: "", label: "student startups already shipping" },
  { value: 100, suffix: "M$", label: "Polaris Startup Credits" },
  { value: 6, suffix: " Digit", label: "students crossing revenue" },
  { value: 2025, suffix: "", label: "founding year. we are day one." },
] as const;

export const journey = [
  {
    code: "01",
    title: "IDEATE",
    body: "Steal a table, start a circle. We pressure-test ideas before they become slide decks.",
  },
  {
    code: "02",
    title: "PITCH",
    body: "Five minutes. No fluff. Mentors who have shipped, not professors who have lectured.",
  },
  {
    code: "03",
    title: "BUILD",
    body: "A week to go from notion doc to live URL. Sleep is optional. Shipping is not.",
  },
  {
    code: "04",
    title: "SHIP",
    body: "Real users. Real internships. Real products in AI, PM and cloud from year one.",
  },
  {
    code: "05",
    title: "FUND",
    body: "Intro to operators, VCs already in the Polaris orbit, and a stage that isn't pretend.",
  },
] as const;

export const initiatives = [
  {
    slug: "polar-summit",
    title: "Polar Summit",
    kicker: "Flagship",
    blurb:
      "Our two-day north star. Founders, operators and students in one room. Talks, builds, and a closing pitch that actually matters.",
    detail:
      "Think E-Summit energy without the 2014 conference cosplay. Polar Summit is built like a festival: stages, late-night build rooms, founder AMAs, and a closing Pitch Night with people who write cheques, or at least reply to emails.",
    image: "/images/summit.jpg",
    format: "2 days · campus + livestream",
  },
  {
    slug: "pitch-night",
    title: "Pitch Night",
    kicker: "Competition",
    blurb:
      "Five minutes. Live scoring. Public roasting, private mentoring. Winner gets intros, not a plastic trophy.",
    detail:
      "Modeled on Million-at-Stake / Empresario energy, stripped for a new campus. You pitch. The room votes. Mentors stay after for office hours. No 40-slide decks. If you cannot say it in five minutes, you do not have it yet.",
    image: "/images/pitch-night.jpg",
    format: "Monthly · 5 min + Q&A",
  },
  {
    slug: "build-week",
    title: "Build Week",
    kicker: "Bootcamp",
    blurb:
      "Seven days. Idea to landing page to first users. Designers, PMs and engineers locked in.",
    detail:
      "A sprint, not a seminar. Teams form on day one. Mentors drop in nightly. You ship something people can click by Saturday. Sunday is demo day, then we keep the ones that refuse to die.",
    image: "/images/build-week.jpg",
    format: "7 days · overnight optional",
  },
  {
    slug: "office-hours",
    title: "Office Hours",
    kicker: "Mentorship",
    blurb:
      "Book a slot. Bring the messy version. Product, pitch, pricing, first-hire. We will not do the TED talk.",
    detail:
      "Weekly, bookable, 25 minutes. Alumni operators, campus founders, and people who have sat in rooms Polaris already opened: Blume, Sequoia-orbit, GrowthSchool, founder offices. Come with a question, leave with a next step.",
    image: "/images/founder-circle.jpg",
    format: "Weekly · 25 min slots",
  },
  {
    slug: "founder-circles",
    title: "Founder Circles",
    kicker: "Community",
    blurb:
      "No stage. No formals. 12 people, one founder, one hour. The anti-webinar.",
    detail:
      "Our E-Adda. Informal by design. First-years welcome. Phones down if we can help it. The point is to make entrepreneurship feel like a thing you do with friends at 11pm, not a LinkedIn banner.",
    image: "/images/founder-circle.jpg",
    format: "Biweekly · 12 seats",
  },
  {
    slug: "intern-board",
    title: "Intern Board",
    kicker: "Talent",
    blurb:
      "Polaris students already intern from year one. We turn that into a pipeline for startups, campus and beyond.",
    detail:
      "A living board of roles from student startups, Bangalore operators, and remote teams. If you are hiring, you post. If you want in, you apply. No 200-page brochure. Just work.",
    image: "/images/bangalore-night.jpg",
    format: "Always on · rolling",
  },
] as const;

export const startups = [
  {
    name: "Elite Folks",
    founders: "Kishi Vagarwal & Siddhart",
    batch: "Class of 2024",
    oneLiner:
      "AI-powered platform for coding, interviews, and developer skill-building.",
    traction: "50k+ global visitors · paid users in the US",
    tags: ["EdTech", "AI"],
  },
  {
    name: "Sharesaathi",
    founders: "Saahi Dubey",
    batch: "First year",
    oneLiner: "India's best AI powered platform to invest in private equity.",
    traction: "1.5 cr GMV in 1 month",
    tags: ["FinTech", "AI"],
  },
  {
    name: "MergeShip",
    founders: "Coder's OG",
    batch: "First year",
    oneLiner:
      "Open-source workflow OS for contributors and maintainers.",
    traction: "Built in 24h · pitched to Z47 from 230+ teams",
    tags: ["Open Source", "DevTools"],
  },
  {
    name: "ParkCity",
    founders: "Manav Nayak",
    batch: "First year (Project 1)",
    oneLiner: "A premium parking discovery app that helps find, compare, navigate and list parking spaces.",
    traction: "Active beta",
    tags: ["Mobility", "Consumer"],
  },
  {
    name: "WanderMesh",
    founders: "Manav Nayak",
    batch: "First year (Project 2)",
    oneLiner: "An invite only travel community curating experiences for a curated group of people.",
    traction: "Invite-only community",
    tags: ["Travel", "Community"],
  },
  {
    name: "Ejected Q",
    founders: "Garvit & Anurag",
    batch: "First year",
    oneLiner:
      "Productivity-first 3D runner designed for mindful student breaks.",
    traction: "Shipped as a live 3D web game",
    tags: ["Gaming", "Wellness"],
  },
  {
    name: "Nova Accounts",
    founders: "Shreyas & Utkarsh",
    batch: "First year",
    oneLiner:
      "Digital ledger that auto-categorizes spend for people and small businesses.",
    traction: "MVP in 3 weeks · 10-day beta",
    tags: ["FinTech", "SaaS"],
  },
  {
    name: "Verity",
    founders: "Manav & Harshita",
    batch: "First year",
    oneLiner:
      "AI news layer that strips emotional spin and returns fact-first summaries.",
    traction: "Live product · subscription-first",
    tags: ["AI", "Media"],
  },
  {
    name: "NestHealth",
    founders: "Rajdeep Singh",
    batch: "First year",
    oneLiner:
      "24/7 AI triage plus a fast path to a real doctor.",
    traction: "Barton, the medical assistant, live and free",
    tags: ["HealthTech", "AI"],
  },
] as const;

export const events = [
  {
    id: "pitch-night-01",
    title: "Pitch Night 01",
    date: "18 Sep 2026",
    time: "19:00 IST",
    place: "Polaris Campus · Brookfield",
    status: "upcoming" as const,
    blurb: "First public pitch of the founding year. Five minutes. Live scoreboard.",
    image: "/images/pitch-night.jpg",
  },
  {
    id: "founder-circle-01",
    title: "Founder Circle: Shipping in Year 1",
    date: "02 Oct 2026",
    time: "21:00 IST",
    place: "Closed room · 12 seats",
    status: "upcoming" as const,
    blurb: "Campus founders who already have users. No slides. Bring questions.",
    image: "/images/founder-circle.jpg",
  },
  {
    id: "polar-summit-26",
    title: "Polar Summit '26",
    date: "24–25 Oct 2026",
    time: "All day",
    place: "Polaris · Bengaluru",
    status: "upcoming" as const,
    blurb: "Flagship. Stages, build rooms, and a closing pitch that is not ceremonial.",
    image: "/images/summit.jpg",
  },
  {
    id: "build-week-01",
    title: "Build Week 01",
    date: "10–16 Nov 2026",
    time: "Lock-in",
    place: "Labs + makerspace",
    status: "upcoming" as const,
    blurb: "Seven days. Idea to URL. Demo Saturday. Keep going Sunday.",
    image: "/images/build-week.jpg",
  },
  {
    id: "demo-day-pf-26",
    title: "Demo Day · PF 2026",
    date: "May 2026",
    time: "Live",
    place: "Polaris Campus",
    status: "past" as const,
    blurb:
      "Five unique startups. Real products. Founders and operators from across India in the room.",
    image: "/images/pitch-night.jpg",
    href: "https://www.linkedin.com/posts/polaris-school-of-technology_demo-day-5-unique-startups-pf-2026-activity-7461324235240681473-8gWN",
  },
  {
    id: "vibecon-26",
    title: "VibeCon 2026",
    date: "16–17 Apr 2026",
    time: "Invite only",
    place: "Polaris · Bengaluru",
    status: "past" as const,
    blurb:
      "Emergent × Polaris. YC student track. Top 5 pitched to YC partners. $10k on the table.",
    image: "/images/summit.jpg",
    href: "https://www.linkedin.com/posts/polaris-school-of-technology_vibecon-2026-activity-7455530514528264192-pwxE",
  },
];

export const ycQuote = {
  text: "We look at the founders. We’re looking for people who are builders, not just coming up with ideas, but going out in the world and making them happen. That’s exactly what you’re teaching at Polaris.",
  name: "Jared Friedman",
  org: "Partner, Y Combinator",
} as const;

export const signals = [
  {
    kicker: "Y Combinator",
    title: "YC came to Polaris",
    blurb:
      "First time Y Combinator hit India through VibeCon. Polaris powered the student track. Top 5 teams pitched YC partners.",
    date: "Apr 2026",
    href: "https://www.linkedin.com/posts/polaris-school-of-technology_y-combinator-is-coming-to-polaris-activity-7448384974723915776-DdCC",
    image: "/images/summit.jpg",
  },
  {
    kicker: "YC × Polaris",
    title: "Jared Friedman, on campus",
    blurb:
      "YC’s Jared Friedman sat with founder Mukul Rustagi. The bar: builders, not exam-takers.",
    date: "May 2026",
    href: "https://www.linkedin.com/posts/polaris-school-of-technology_y-combinator-x-polaris-activity-7465046347168186368-bWOL",
    image: "/images/founder-circle.jpg",
  },
  {
    kicker: "VibeCon",
    title: "They set the stage on fire",
    blurb:
      "Builders from Anthropic, YC, Stripe, Razorpay, Lightspeed, MongoDB, Logitech in the same room as Polaris students.",
    date: "Apr 2026",
    href: "https://www.linkedin.com/posts/polaris-school-of-technology_vibecon-2026-activity-7455530514528264192-pwxE",
    image: "/images/summit.jpg",
  },
  {
    kicker: "Demo Day",
    title: "Five startups. Real products.",
    blurb:
      "Not slide decks. Live demos in front of founders and operators from across India.",
    date: "May 2026",
    href: "https://www.linkedin.com/posts/polaris-school-of-technology_demo-day-5-unique-startups-pf-2026-activity-7461324235240681473-8gWN",
    image: "/images/pitch-night.jpg",
  },
  {
    kicker: "Fellowship",
    title: "₹1 Cr to sit inside real companies",
    blurb:
      "Six-month residential fellowship. 10 students. India’s most ambitious startups and funds. Not another internship certificate.",
    date: "Jun 2026",
    href: "https://www.linkedin.com/posts/polaris-school-of-technology_polaris-fellowship-activity-7469680731309379584-fX1r",
    image: "/images/bangalore-night.jpg",
  },
  {
    kicker: "Industry",
    title: "5,000 hours. Then the room.",
    blurb:
      "120+ at MLH. 1,500+ at India’s first vibe-coding hackathon. 500+ apps. 200+ smart contracts. Skills over the name on paper.",
    date: "Apr 2026",
    href: "https://www.linkedin.com/posts/polaris-school-of-technology_polaris-industry-integration-activity-7448678761631363072-_VyD",
    image: "/images/build-week.jpg",
  },
] as const;

export const coreTeam = [
  { name: "Priyanshu", image: "/images/team/priyanshu.png" },
  { name: "Krishiv", image: "/images/team/krishiv.png" },
  { name: "Sarthak", image: "/images/team/sarthak.png" },
  { name: "Sakshi", image: "/images/team/sakshi.png" },
  { name: "Priyanka", image: "/images/team/priyanka.png" },
  { name: "Kulratan", image: "/images/team/kulratan.png" },
  { name: "Manav", image: "/images/team/manav.png" },
  { name: "Saahi", image: "/images/team/saahi.png" },
] as const;

export const roles = [
  {
    title: "Overall Coordinator",
    brief: "Sets the north star, unblocks the rest, takes the heat.",
    seats: 2,
  },
  {
    title: "Events",
    brief: "Makes Pitch Night feel like a drop, not a timetable slot.",
    seats: 3,
  },
  {
    title: "Design & Brand",
    brief: "The reason we will never look like a 2018 college club.",
    seats: 2,
  },
  {
    title: "Web & Product",
    brief: "This site, the intern board, and whatever we ship next.",
    seats: 2,
  },
  {
    title: "Content",
    brief: "Short-form, long-form, founder stories. No brochure voice.",
    seats: 2,
  },
  {
    title: "Outreach",
    brief: "Sponsors, other cells, Bangalore operators. DMs that land.",
    seats: 2,
  },
  {
    title: "Startup Support",
    brief: "Office hours ops, founder directory, intern board.",
    seats: 2,
  },
  {
    title: "Community",
    brief: "Circles, Discord, the group chat that actually helps.",
    seats: 2,
  },
] as const;

export const ecosystem = [
  { name: "Sajith Pai", org: "Blume Ventures" },
  { name: "Jacob Singh", org: "ex-Blinkit · Sequoia India" },
  { name: "Vaibhav Sisinty", org: "GrowthSchool" },
  { name: "Prerna Raman", org: "Circle Health" },
] as const;

export const tracks = ["Applied AI", "Product Management", "Cloud & Big Data"] as const;

export const marqueeWords = [
  "IDEATE",
  "PITCH",
  "BUILD",
  "SHIP",
  "FUND",
  "REPEAT",
] as const;
