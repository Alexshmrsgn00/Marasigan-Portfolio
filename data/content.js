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
  ["Projects", "#samples"], ["Services", "#services"], ["Pricing", "#pricing"],
];

export const stats = [["6", "Years of experience"], ["500+", "Websites maintained"], ["3", "Companies worked with"]];

export const skills = ["React.js", "Next.js", "JavaScript", "TypeScript", "Vue.js", "PHP", "MySQL", "Tailwind CSS", "HTML", "CSS", "Figma", "GA4", "Lighthouse", "GitHub Actions", "HubSpot", "Claude", "ChatGPT"];

export const jobs = [
  { when: "Sept 2025 – Present", role: "Web Developer", org: "Artbi Global Philippines", note: "Dashboards and websites with React, Next.js, PHP and MySQL, including the YES! Free WiFi site." },
  { when: "May – Aug 2025", role: "Front-end Developer (contract)", org: "CRJ Partners LLC", note: "Front-end development with Vue.js." },
  { when: "May 2019 – Dec 2024", role: "Front-end Developer", org: "Transcosmos Asia Philippines", note: "Maintained and updated more than 500 websites." },
  { when: "2014 – 2019", role: "BS Information Technology", org: "STI College Balayan" },
];

// type: web | poster | video | ui. Every sample needs an `image` (file in public/images, path starts with /images/).
// The "All" tab shows the FIRST 6 samples below, so put your best work at the top.
// Picking a category shows every sample of that type, however many you add.
// Websites: add url: "https://..." and the whole card opens that link in a new tab ("" = no link).
// Posters and videos: clicking the card opens a pop-up. `image` is the thumbnail and the poster you see in the pop-up.
//   Video from a file:  video: "/videos/promo.mp4"  (save the file in public/videos)
//   Video from YouTube: embed: "https://www.youtube.com/embed/VIDEO_ID"
export const samples = [
  { title: "YES! Free WiFi - Business Website and Digital Marketing Platform", type: "web", image: "/images/yesadssolution.png", url: "https://yesadssolution.com/artbi", dark: true },
  { title: "YES! Free WiFi - Network and Advertising Management Dashboard", type: "web", image: "/images/yes-dashboard.png", url: "https://54.255.150.15/", dark: true },
  { title: "EMLI School Website Design & Development", type: "web", image: "/images/emli.png", url: "https://emli-site.vercel.app/", dark: true },
  { title: "Yes!Redeem Web App", type: "web", image: "/images/yes-redeem.png", url: "https://yesadssolution.com/yes-redeem", dark: true },
  { title: "Promotional & Marketing Materials Design", type: "poster", image: "/images/batangas-port.png" },
  { title: "Video Marketing & Promotional Content", type: "video", image: "/images/eng-cover.png", video: "/images/english-version.mp4" },
  // Additional samples:

  // { title: "Analytics dashboard UI", type: "ui", dark: true },
];
export const sampleTabs = [["all", "All"], ["web", "Websites"], ["poster", "Posters"], ["video", "Videos"]];
export const typeLabel = { web: "Website", poster: "Poster", video: "Video", ui: "UI design" };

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