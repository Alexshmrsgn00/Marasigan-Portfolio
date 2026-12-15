"use client";
import { useRef, useState } from "react";
import { Section, Heading } from "./ui";
import { profile } from "@/data/content";

const stats = [["7", "Years of experience"], ["500+", "Websites maintained"], ["3", "Companies worked with"]];

const values = [
  ["Fast", "Pages that load quickly on any device.", "M13 2 3 14h9l-1 8 10-12h-9l1-8z"],
  ["Clean", "Simple layouts that are easy to read and use.", "M3 3h18v18H3zM3 9h18M9 21V9"],
  ["Easy to manage", "Sites your team can update without calling a developer.", "M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"],
];

/* ---------- 3D portrait of me ----------
   My photo is split into two layers: the background (sea and sky) and me, cut out.
   They sit at different depths, so when the card tilts they slide against each other.
   Files (in /public):  alex-bg.webp  = background,  alex-person.webp = me, cut out. */
const BG = "/alex-bg.webp";
const PERSON = "/alex-person.webp";

function PortraitCard() {
  const wrap = useRef(null);
  const [hover, setHover] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = (e) => {
    const r = wrap.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;   // 0..1
    const py = (e.clientY - r.top) / r.height;
    setTilt({ x: (0.5 - py) * 20, y: (px - 0.5) * 28 });
    wrap.current.style.setProperty("--gx", `${px * 100}%`);
    wrap.current.style.setProperty("--gy", `${py * 100}%`);
  };

  return (
    <div
      ref={wrap}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setTilt({ x: 0, y: 0 }); }}
      onMouseMove={onMove}
      className="relative mx-auto aspect-[18/25] w-full max-w-[290px] sm:max-w-[380px] print:hidden"
      style={{ perspective: "1100px" }}
      role="img"
      aria-label="Photo of Alexandra Marasigan smiling in shallow sea water"
    >
      {/* soft glow on the "floor" under the card */}
      <div className="absolute -bottom-8 left-1/2 h-8 w-[70%] -translate-x-1/2 rounded-full bg-brand/40 blur-xl" aria-hidden="true" />

      {/* Everything inside tilts together. While the mouse is away it sways on its own. */}
      <div
        className={`absolute inset-0 ${hover ? "transition-transform duration-150 ease-out" : "animate-sway motion-reduce:animate-none"}`}
        style={{ transformStyle: "preserve-3d", ...(hover ? { transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` } : {}) }}
      >
        {/* Layer 1, farthest: the sea and sky */}
        <div className="absolute inset-0 overflow-hidden rounded-[32px] border border-[#1d2a21] bg-black shadow-[0_30px_70px_-30px_rgba(0,200,83,.8)]" style={{ transform: "translateZ(-30px)" }}>
          <img src={BG} alt="" className="size-full scale-[1.14] object-cover" draggable="false" />
          {/* green tint so the photo sits in the site's colors */}
          <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,200,83,.10),rgba(0,0,0,.28))]" aria-hidden="true" />
          {/* light reflection that follows the mouse */}
          <span className="absolute inset-0 [background:radial-gradient(circle_at_var(--gx,30%)_var(--gy,20%),rgba(255,255,255,.32),transparent_55%)]" aria-hidden="true" />
        </div>

        {/* Layer 2, closer: me. The bottom fades into the water. */}
        <img
          src={PERSON}
          alt=""
          draggable="false"
          className="pointer-events-none absolute inset-0 size-full select-none object-cover"
          style={{
            transform: "translateZ(64px)",
            filter: "drop-shadow(0 18px 18px rgba(0,0,0,.45))",
            WebkitMaskImage: "linear-gradient(to bottom, #000 80%, transparent 94%)",
            maskImage: "linear-gradient(to bottom, #000 80%, transparent 94%)",
          }}
        />

        {/* Layer 3, closest: tags */}
        <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-black px-4 py-2 text-[13px] font-medium text-white shadow-[0_10px_24px_-8px_rgba(0,0,0,.7)]" style={{ transform: "translateZ(110px)" }}>
          <i className="size-2 rounded-full bg-brand" />
          {profile.location}
        </span>
        <div className="absolute right-1 top-8 rounded-2xl rounded-bl-sm border border-line bg-bg px-3.5 py-1.5 text-[13px] font-semibold sm:px-4 sm:py-2 sm:text-sm md:-right-6 md:top-10 shadow-[0_12px_30px_-12px_rgba(0,200,83,.7)]" style={{ transform: "translateZ(130px)" }} aria-hidden="true">
          Nice to meet you!
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <Section id="about">
      <div className="grid items-center gap-14 md:grid-cols-[.85fr_1.15fr] md:gap-16">
        <PortraitCard />

        <div>
          <Heading>The person behind the code.</Heading>
          <p className="mb-4 mt-4 max-w-[56ch] text-mute">
            I’m Alexandra, a web developer from Makati City. I started in front-end development and kept more than 500 websites running at Transcosmos Asia Philippines. Today I build dashboards and websites with React, Next.js, PHP and MySQL at Artbi Global Philippines, and I’m taking on freelance clients.
          </p>
          <p className="mb-8 max-w-[56ch] text-mute">
            I also use AI tools like Claude and ChatGPT to work faster without cutting corners.
          </p>

          <div className="mb-8 grid gap-3 sm:grid-cols-3">
            {values.map(([title, text, d]) => (
              <div key={title} className="flex items-start gap-4 rounded-2xl border border-line bg-soft p-4 transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[0_16px_32px_-16px_rgba(0,200,83,.55)] sm:block">
                <span className="mb-0 grid size-10 shrink-0 sm:mb-3 sm:size-9 place-items-center rounded-xl bg-grad text-black">
                  <svg viewBox="0 0 24 24" className="size-[18px] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]" aria-hidden="true"><path d={d} /></svg>
                </span>
                <div>
                  <h3 className="font-display text-lg font-extrabold leading-tight">{title}</h3>
                  <p className="mt-1 text-sm text-mute">{text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 border-t border-line pt-6">
            {stats.map(([n, label]) => (
              <div key={label}>
                <b className="block font-display text-3xl font-extrabold leading-tight text-deep sm:text-4xl">{n}</b>
                <small className="block text-[13px] leading-snug text-mute sm:text-sm">{label}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}