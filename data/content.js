// Edit your content here. Components read everything from this file.
export const profile = {
  name: "Alexandra Marasigan",
  short: "Alexandra M.",
  location: "Makati City, Philippines",
  email: "alexandramarasigan3712@gmail.com",
  phone: "+63 931 787 5480",
  tel: "+639000000000",
};

export const nav = [
  ["Home", "#home"], ["About", "#about"], ["Experience", "#experience"],
  ["Samples", "#samples"], ["Services", "#services"], ["Pricing", "#pricing"],
];

export const stats = [["6", "Years of experience"], ["500+", "Websites maintained"], ["3", "Companies worked with"]];

export const skills = ["React.js", "Next.js", "JavaScript", "TypeScript", "Vue.js", "PHP", "MySQL", "Tailwind CSS", "HTML", "CSS", "Figma", "GA4", "Lighthouse", "GitHub Actions", "HubSpot", "Claude", "ChatGPT"];

export const jobs = [
  { when: "Sept 2025 – Present", role: "Web Developer", org: "Artbi Global Philippines", note: "Dashboards and websites with React, Next.js, PHP and MySQL, including the YES! Free WiFi site." },
  { when: "May – Aug 2025", role: "Front-end Developer (contract)", org: "CRJ Partners LLC", note: "Front-end development with Vue.js." },
  { when: "May 2019 – Dec 2024", role: "Front-end Developer", org: "Transcosmos Asia Philippines", note: "Maintained and updated more than 500 websites." },
  { when: "2014 – 2019", role: "BS Information Technology", org: "STI College Balayan" },
];

// type: web | poster | ui. kind picks the mockup drawn in components/Samples.jsx.
// TODO: replace mockups with real screenshots (add `image: "/images/x.png"` and render it).
export const samples = [
  { title: "YES! Free WiFi website", type: "web", kind: "site", image: "./images/yesadssolution.png", dark: true },
  { title: "Yes! Dashboard", type: "web", kind: "site2", image: "./images/yes-dashboard.png", dark: true },
  { title: "Event launch poster", type: "poster", kind: "posterA", dark: true },
  { title: "Promo sale poster", type: "poster", kind: "posterB" },
  { title: "Mobile app screen", type: "ui", kind: "phone" },
  { title: "Analytics dashboard UI", type: "ui", kind: "dash", dark: true },
];
export const sampleTabs = [["all", "All"], ["web", "Websites"], ["poster", "Posters"], ["ui", "UI design"]];
export const typeLabel = { web: "Website", poster: "Poster", ui: "UI design" };

export const services = [
  ["Websites", "Landing pages", "One focused page that explains your offer and gets people to contact you."],
  ["Websites", "Business and eCommerce sites", "Multi-page sites and online stores that load quickly and rank well."],
  ["Apps", "Single-page apps", "Smooth, app-like experiences built with React and Next.js."],
  ["Data", "Admin and analytics dashboards", "Charts, tables and reports that turn your database into decisions."],
  ["Apps", "Custom web apps", "Tools built around how your business actually works."],
  ["Fixes", "API, database and bug fixes", "Connect your systems, speed up slow pages and fix what’s broken."],
];

export const steps = [
  ["Discover", "We talk about your goals, your visitors and your budget. I send back a plan and a quote."],
  ["Design", "I design the layout in Figma so you can approve how it looks before any code is written."],
  ["Build", "I build with React, Next.js, PHP and MySQL and share progress at each stage."],
  ["Test and launch", "I test on every device, check performance, deploy and fix issues after go-live."],
];

// TODO: set your real prices.
export const plans = [
  { name: "Landing page", price: "$250+", meta: "One page, 3 to 5 days", items: ["Responsive design", "Contact form", "Basic SEO setup"] },
  { name: "Business site", price: "$800+", meta: "Up to 8 pages, 2 to 3 weeks", items: ["Custom design in Tailwind", "CMS or admin panel", "Performance tuning"], pop: true },
  { name: "Dashboard or web app", price: "$1,500+", meta: "Scoped per project", items: ["API and database integration", "Charts and reports", "Login and user roles"] },
];
