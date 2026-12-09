"use client";
import { useRef } from "react";
import PrintButton from "./PrintButton";

// Page-load entrance: each piece rises in turn (one orchestrated sequence).
const rise = (delay) => ({ animationDelay: `${delay}s` });
const enter = "animate-rise motion-reduce:animate-none";

const BASE_TILT = "perspective(1400px) rotateY(-10deg) rotateX(5deg)";
const clamp = (n) => Math.max(-1, Math.min(1, n));

// Floating tech tags that sit in front of the browser window (translateZ gives them depth).
const tags = [
  ["React", "left-[-18px] top-[6px]", "0s"],
  ["Next.js", "right-[-14px] top-[150px]", "-1.7s"],
  ["Tailwind CSS", "left-[6px] top-[392px]", "-3.2s"],
];

export default function Hero() {
  const header = useRef(null);
  const scene = useRef(null);

  // The green spotlight follows the mouse, and the browser window tilts toward it.
  const onMove = (e) => {
    const h = header.current;
    if (h) {
      const r = h.getBoundingClientRect();
      h.style.setProperty("--mx", `${e.clientX - r.left}px`);
      h.style.setProperty("--my", `${e.clientY - r.top}px`);
    }
    const s = scene.current;
    if (s) {
      const b = s.getBoundingClientRect();
      const dx = clamp((e.clientX - (b.left + b.width / 2)) / b.width);
      const dy = clamp((e.clientY - (b.top + b.height / 2)) / b.height);
      s.style.transform = `perspective(1400px) rotateY(${-10 + dx * 9}deg) rotateX(${5 - dy * 8}deg)`;
    }
  };
  const onLeave = () => { if (scene.current) scene.current.style.transform = BASE_TILT; };

  return (
    <header
      ref={header}
      id="home"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative grid items-center gap-14 pb-24 pt-12 md:grid-cols-[1.1fr_1fr] print:block print:pb-6 print:pt-0"
    >
      {/* Faint green grid + a spotlight that follows the mouse */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-0 -left-6 -right-6 -top-12 -z-10 [background-image:linear-gradient(to_right,rgba(0,200,83,.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,200,83,.1)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_65%_40%,#000,transparent_72%)] print:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-0 -left-6 -right-6 -top-12 -z-10 print:hidden"
        style={{ background: "radial-gradient(420px circle at var(--mx,72%) var(--my,35%), rgba(0,200,83,.16), transparent 65%)" }}
      />

      {/* LEFT: who I am */}
      <div>
        <div className={`${enter} mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-soft px-4 py-1.5 text-sm print:hidden`} style={rise(0)}>
          <i className="size-[9px] animate-ping-green rounded-full bg-brand motion-reduce:animate-none" />
          Open to full-time roles and freelance projects
        </div>

        <p className={`${enter} mb-4 font-display text-lg font-bold text-mute`} style={rise(0.1)}>
          Alexandra Marasigan · Web developer
        </p>

        <h1 className={`${enter} font-display text-[clamp(40px,5.8vw,76px)] font-extrabold leading-[1.02] tracking-tight`} style={rise(0.2)}>
          Hi, I’m{" "}
          <span className="animate-shimmer bg-[linear-gradient(90deg,#00c853,#c6f600,#00c853)] bg-[length:200%_100%] bg-clip-text text-transparent motion-reduce:animate-none">Alex!</span>{" "}
          I create websites that scroll smooth and{" "}
          <span className="relative inline-block">
            close deals.
            <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true" className="absolute -bottom-2 left-0 h-3 w-full">
              <path d="M2 8 Q25 0 50 7 T100 7 T150 7 T198 6" pathLength="1" fill="none" stroke="#00c853" strokeWidth="4" strokeLinecap="round" className="animate-stroke [stroke-dasharray:1] motion-reduce:animate-none" />
            </svg>
          </span>
        </h1>
        <p className={`${enter} my-8 max-w-[46ch] text-lg text-mute`} style={rise(0.5)}>
          7 years of experience building business sites, admin dashboards, landing pages and custom web apps.
        </p>
        <div className={`${enter} flex flex-wrap gap-3 print:hidden`} style={rise(0.65)}>
          <a href="#contact" className="btn">Get a free quote</a>
          <PrintButton className="btn btn-ghost">Save resume as PDF</PrintButton>
        </div>
      </div>

      {/* RIGHT: a sample site that scrolls on its own, then a visitor requests a quote. Tilts toward the mouse. */}
      <div className={`${enter} print:hidden`} style={rise(0.35)}>
        <div
          className="relative mx-auto [--s:.6] sm:[--s:.8] md:[--s:.62] lg:[--s:.88] xl:[--s:.95]"
          style={{ width: "calc(480px * var(--s))", height: "calc(430px * var(--s))" }}
          role="img"
          aria-label="Animation of a sample website scrolling by itself while a visitor requests a free quote"
        >
          <div className="absolute left-0 top-0 origin-top-left" style={{ width: 480, height: 430, transform: "scale(var(--s))" }}>
            <div ref={scene} className="absolute inset-0 transition-transform duration-300 ease-out" style={{ transform: BASE_TILT, transformStyle: "preserve-3d" }}>
              <div className="absolute -inset-8 -z-10 rounded-full bg-brand/20 blur-3xl" aria-hidden="true" />

              {/* Browser window */}
              <div className="absolute left-0 top-10 w-[480px] overflow-hidden rounded-2xl border border-[#1d2a21] bg-black shadow-[0_30px_80px_-30px_rgba(0,200,83,.7)]" aria-hidden="true">
                <span className="absolute inset-x-0 top-0 z-10 h-[3px] bg-grad" />
                <div className="flex h-9 items-center gap-1.5 px-4">
                  <i className="size-2.5 rounded-full bg-brand" /><i className="size-2.5 rounded-full bg-[#2b332d]" /><i className="size-2.5 rounded-full bg-[#2b332d]" />
                  <span className="ml-3 flex-1 rounded-md bg-[#161d18] px-3 py-0.5 text-center text-[11px] text-[#9aa39c]">yourbusiness.com</span>
                </div>

                <div className="relative h-[324px] overflow-hidden bg-white text-black">
                  <div className="animate-pagescroll motion-reduce:animate-none">
                    {/* Section 1: header and hero */}
                    <div className="h-[260px] px-6 pt-4">
                      <div className="flex h-8 items-center justify-between text-[11px]">
                        <span className="flex items-center gap-2 font-bold"><i className="size-5 rounded-md bg-grad" />YourBrand</span>
                        <span className="flex items-center gap-4 text-[#5a5f5b]">Services<span>Work</span><b className="rounded-full bg-black px-3 py-1 font-semibold text-white">Book a call</b></span>
                      </div>
                      <div className="mt-6 grid grid-cols-[1.25fr_1fr] items-center gap-4">
                        <div>
                          <h3 className="text-[27px] font-extrabold leading-[1.04] tracking-tight">Your business, online and growing.</h3>
                          <p className="mt-2 text-[11px] text-[#5a5f5b]">A fast site that turns visitors into customers.</p>
                          <div className="mt-4 flex gap-2 text-[11px] font-bold">
                            <span className="rounded-full bg-grad px-3.5 py-1.5">Get started</span>
                            <span className="rounded-full border-2 border-black px-3 py-1">See work</span>
                          </div>
                        </div>
                        <div className="relative aspect-square rounded-[28px] bg-grad">
                          <div className="absolute -left-4 bottom-5 w-24 rounded-xl bg-white p-2 shadow-[0_10px_24px_-8px_rgba(0,0,0,.4)]">
                            <div className="flex h-8 items-end gap-1">
                              {[40, 65, 50, 85, 100].map((h, i) => <span key={i} style={{ height: `${h}%` }} className="flex-1 rounded-sm bg-black" />)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Section 2: three feature cards */}
                    <div className="h-[200px] px-6 pt-8">
                      <h4 className="text-[15px] font-extrabold">Why customers choose you</h4>
                      <div className="mt-4 grid grid-cols-3 gap-3">
                        {["Fast loading", "Mobile ready", "Easy to manage"].map((t, i) => (
                          <div key={t} className="rounded-xl border border-[#e3e6e3] p-3">
                            <i className={`mb-2 block size-7 rounded-lg ${i === 1 ? "bg-grad" : "bg-black"}`} />
                            <b className="text-[11px]">{t}</b>
                            <div className="mt-2 h-1.5 rounded bg-[#e3e6e3]" /><div className="mt-1.5 h-1.5 w-2/3 rounded bg-[#e3e6e3]" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Section 3: call to action */}
                    <div className="h-[220px] p-5">
                      <div className="flex h-full flex-col items-center justify-center rounded-2xl bg-black text-center text-white [background-image:radial-gradient(circle_at_50%_0%,rgba(0,200,83,.45),transparent_65%)]">
                        <h4 className="text-[18px] font-extrabold">Ready to grow your business?</h4>
                        <p className="mt-1 text-[11px] text-[#aab1ab]">Tell us what you need.</p>
                        <span className="relative mt-4 block animate-press motion-reduce:animate-none">
                          <span className="relative block overflow-hidden rounded-full bg-grad px-6 py-3 text-[13px] font-bold text-black">
                            Get a free quote
                            <span className="absolute inset-0 animate-ripple rounded-full bg-white/60 motion-reduce:hidden" />
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Visitor's cursor */}
                  <svg viewBox="0 0 22 22" className="absolute left-0 top-0 z-10 size-[22px] animate-cursor opacity-0 drop-shadow-[0_2px_3px_rgba(0,0,0,.45)] motion-reduce:hidden" aria-hidden="true">
                    <path d="M2 2 L2 17 L6.2 13.3 L9.2 20 L12 18.8 L9 12.2 L14.5 12 Z" fill="#fff" stroke="#000" strokeWidth="1.3" strokeLinejoin="round" />
                  </svg>

                  {/* Result: a quote request arrives */}
                  <div className="absolute right-3 top-3 z-10 flex animate-toast items-center gap-2.5 rounded-xl border border-[#e3e6e3] bg-white py-2 pl-2.5 pr-4 opacity-0 shadow-[0_12px_30px_-10px_rgba(0,0,0,.45)] motion-reduce:hidden">
                    <i className="grid size-6 place-items-center rounded-full bg-grad text-[13px] font-extrabold not-italic">✓</i>
                    <span className="text-[11px] leading-tight"><b className="block text-[12px]">New quote request</b><span className="text-[#5a5f5b]">Just now</span></span>
                  </div>
                </div>
              </div>

              {/* Floating tags in front of the window */}
              {tags.map(([label, pos, delay]) => (
                <div key={label} className={`absolute ${pos}`} style={{ transform: "translateZ(70px)" }} aria-hidden="true">
                  <div className="flex animate-float items-center gap-2 rounded-full border border-[#26302a] bg-black/90 px-3.5 py-1.5 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(0,200,83,.7)] backdrop-blur motion-reduce:animate-none" style={{ animationDelay: delay }}>
                    <i className="size-2 rounded-full bg-brand" />{label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 md:block print:hidden" aria-hidden="true">
        <div className="flex h-9 w-[22px] justify-center rounded-full border-2 border-mute pt-1.5">
          <i className="block size-1.5 animate-dot rounded-full bg-brand motion-reduce:animate-none" />
        </div>
      </div>
    </header>
  );
}
