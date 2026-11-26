import { Section, Heading, Sub } from "./ui";
import { profile, stats } from "@/data/content";

export default function About() {
  return (
    <Section id="about">
      <div className="grid items-center gap-8 md:grid-cols-[.8fr_1.2fr] md:gap-14">
        {/* TODO: replace with your photo: <Image src="/me.jpg" ... /> */}
        <div role="img" aria-label="Portrait placeholder" className="relative grid aspect-square max-w-xs place-items-center overflow-hidden rounded-[28px] bg-grad font-display text-[clamp(72px,12vw,130px)] font-extrabold tracking-tighter text-black md:max-w-none">
          AM
          <span className="absolute bottom-3.5 left-3.5 rounded-full bg-black px-3.5 py-1.5 font-sans text-[13px] font-medium tracking-normal text-white">{profile.location}</span>
        </div>
        <div>
          <Heading>Hi, I’m Alexandra. I turn ideas into websites that work.</Heading>
          <Sub className="mb-5">
            I’m a web developer with six years of experience. I started in front-end development, keeping more than 500 websites running at Transcosmos Asia Philippines. Today I build dashboards and websites with React, Next.js, PHP and MySQL at Artbi Global Philippines, and I’m now taking on freelance clients.
          </Sub>
          <p className="mb-5 max-w-[56ch] text-mute">
            I care about pages that load fast, look clean and are easy for your team to manage. I also use AI tools like Claude and ChatGPT to work faster without cutting corners.
          </p>
          <p className="mb-5"><b>Open to:</b> full-time roles, freelance projects and contract work.</p>
          <div className="grid grid-cols-3 gap-3">
            {stats.map(([n, label]) => (
              <div key={label} className="rounded-2xl border border-line bg-soft p-4 transition duration-300 hover:-translate-y-1 hover:border-brand">
                <b className="block font-display text-4xl font-extrabold leading-tight text-deep">{n}</b>
                <small className="text-sm text-mute">{label}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
