export const profile = {
  name: "Hiago Branco",
  tagline: "I build the emails, journeys and automations that talk to customers, and I'm now teaching machines to help.",
  role: "Email Marketing Developer at Wellhub",
  location: "São Paulo, Brazil",
  summary:
    "I work where marketing, design and code meet, for consumers, businesses and partners. Over ten years I've gone from building websites to running CRM programs and leading a marketing team, which means I understand a campaign from the first idea to the last line of HTML. Today I focus on lifecycle email at scale and on AI-powered workflows that take the repetitive work off a team's plate.",
  education: "Postgraduate in Vibe Coding AI · B.Sc. Digital Marketing · B.A. Business Administration",
  links: {
    linkedin: "https://www.linkedin.com/in/branco-hiago/",
    email: "mailto:hiagofbranco@gmail.com",
  },
};

export type Tool = { name: string; src: string };
export const platforms: Tool[] = [
  { name: "Braze", src: "/logos/braze.png" },
  { name: "HubSpot", src: "/logos/hubspot.svg" },
  { name: "Salesforce", src: "/logos/salesforce.svg" },
  { name: "Webflow", src: "/logos/webflow.svg" },
  { name: "WordPress", src: "/logos/wordpress.svg" },
];
export const ai: Tool[] = [
  { name: "ChatGPT", src: "/logos/openai.svg" },
  { name: "Gemini", src: "/logos/googlegemini.svg" },
  { name: "Claude", src: "/logos/claude.svg" },
];
export const design: Tool[] = [
  { name: "Photoshop", src: "/logos/photoshop.svg" },
  { name: "Figma", src: "/logos/figma.svg" },
];
export const stack: Tool[] = [
  { name: "JavaScript", src: "/logos/javascript.svg" },
  { name: "PHP", src: "/logos/php.svg" },
  { name: "HTML", src: "/logos/html5.svg" },
];

export type Job = {
  company: string;
  role: string;
  period: string;
  place?: string;
  intro: string;
  points: string[];
  tools?: Tool[];
  note?: string;
  tags?: string[];
  site?: { url: string; label: string; img: string };
  gallery?: { src: string; title: string; lang: string }[];
  stats?: { value: string; label: string }[];
};

export const crmJobs: Job[] = [
  {
    company: "Wellhub",
    role: "Email Marketing Developer",
    period: "Apr 2025 – Present",
    place: "São Paulo",
    tags: ["B2B", "B2C", "Partners"],
    gallery: [
      { src: "/work/email-1.webp", title: "Gift yourself access", lang: "English" },
      { src: "/work/email-2.webp", title: "1 month for R$1", lang: "Portuguese" },
      { src: "/work/email-3.webp", title: "From A to Zen", lang: "Portuguese" },
      { src: "/work/email-4.webp", title: "Bring match-day energy home", lang: "English" },
      { src: "/work/email-5.webp", title: "Meet Wellhub AI", lang: "English" },
    ],
    stats: [
      { value: "100+", label: "emails delivered every month" },
      { value: "10+", label: "countries in global campaigns" },
    ],
    intro:
      "Formerly Gympass. I make email that's fast to produce, consistent at scale and good to read, across customers, companies and partners.",
    points: [
      "Ship 100+ emails a month, including global campaigns running in more than 10 countries.",
      "Code responsive, dynamic templates in HTML, CSS and Liquid that hold up across email clients and devices.",
      "Build animated, personalized in-app messages alongside email, with Liquid-driven personalization throughout.",
      "Maintain reusable, atomic-design components across Braze, HubSpot and Salesforce, with personalization and localization built in.",
      "Lead Ditto, an AI-powered creative and workflow tool that automates repetitive CRM production work.",
      "Use AI for email creation, HTML development, content adaptation and multilingual workflows.",
      "Write the documentation and standards that keep design, marketing and engineering aligned.",
    ],
    tools: [platforms[0], platforms[1], platforms[2], ai[0], ai[2]],
  },
  {
    company: "Daki",
    tags: ["B2C"],
    gallery: [
      { src: "/work/daki-1.webp", title: "Black Daki", lang: "Portuguese" },
      { src: "/work/daki-2.webp", title: "Second-anniversary letter", lang: "Portuguese" },
      { src: "/work/daki-3.webp", title: "Snacks & drinks night in", lang: "Portuguese" },
      { src: "/work/daki-4.webp", title: "Cleaning day, 50% off", lang: "Portuguese" },
    ],
    role: "Email Marketing Developer & Front-End Developer",
    period: "Mar 2022 – Jan 2026",
    place: "São Paulo",
    intro: "Almost four years on both sides of the screen: the website and the emails of a fast-moving quick-commerce brand.",
    site: { url: "https://soudaki.com/", label: "soudaki.com", img: "/work/daki-site.webp" },
    points: [
      "Developed the brand's website, soudaki.com, from front-end implementation to campaign updates.",
      "Built and maintained email campaigns for the brand's customer journeys, from promotions to brand letters.",
    ],
    tools: [platforms[0], stack[2], stack[0]],
  },
  {
    company: "OrçaFascio",
    tags: ["B2B", "B2C"],
    role: "Marketing Manager",
    period: "Sep 2022 – Feb 2025",
    place: "Santo André",
    intro:
      "Started as Marketing Coordinator, then led the marketing team as manager. Running CRM alongside every other channel gave me a much wider view of how customers actually decide.",
    points: [
      "Led a team of eight across CRM, organic, paid media, design and creative.",
      "Owned top-to-bottom funnel strategy for B2B and B2G audiences.",
      "Built the performance reports that guided decisions for my team and other departments.",
      "Managed the marketing budget and introduced new conversion-focused technology.",
    ],
    note: "Managing the whole mix, not just CRM, is what broadened my toolkit the most.",
  },
  {
    company: "AMARO",
    tags: ["B2C"],
    role: "Email Marketing Developer & Front-End Developer",
    period: "Oct 2020 – Dec 2021",
    place: "São Paulo",
    intro: "Technical owner of the Braze platform and every email the brand sent.",
    points: [
      "Built all brand email in HTML and Liquid and supported audience segmentation.",
      "Maintained the AMARO Inspire WordPress blog.",
    ],
    tools: [platforms[0], platforms[4], stack[2]],
  },
];

export const earlier = [
  { company: "Ervadoce", tags: ["B2C"], role: "E-commerce Coordinator", period: "2021–2022", text: "Ran the online store and customer base, newsletters and SMS." },
  { company: "Mobly · Imigrantes Bebidas", tags: ["B2C"], role: "Front-End Developer", period: "2019–2020", text: "Landing pages, hotsites, coded newsletters and internal tools." },
  { company: "Starter Digital · Freelance", tags: ["B2B", "B2C"], role: "Web Developer", period: "2011–2018", text: "Websites, e-commerce stores and PHP/MySQL systems for varied clients." },
];
