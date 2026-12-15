"use client";
import { useEffect, useRef, useState } from "react";
import { Section, Heading, Sub } from "./ui";
import PrintButton from "./PrintButton";
import { profile } from "@/data/content";

// Fires once, when the element scrolls into view.
function useSeen() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (!("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return [ref, seen];
}

const reveal = "data-[in=false]:opacity-0 data-[in=true]:animate-rise motion-reduce:data-[in=false]:opacity-100 motion-reduce:data-[in=true]:animate-none";

const icon = "size-5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]";

// Card with a glow that follows the mouse.
function Card({ className = "", glow, delay = 0, children }) {
  const [ref, seen] = useSeen();
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      data-in={seen}
      onMouseMove={move}
      style={seen ? { animationDelay: `${delay}ms` } : undefined}
      className={`group/k relative flex flex-col overflow-hidden rounded-[28px] p-7 transition duration-300 hover:-translate-y-1.5 md:p-10 ${reveal} ${className}`}
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/k:opacity-100" style={{ background: `radial-gradient(380px circle at var(--mx,50%) var(--my,50%),${glow},transparent 70%)` }} />
      {children}
    </div>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const mail = (subject) => `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;

  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); } catch { /* clipboard blocked: ignore */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const [head, headSeen] = useSeen();

  return (
    <Section id="contact" noPrint>
      <div ref={head} data-in={headSeen} className={reveal}>
        <Heading>Let’s work together</Heading>
        <Sub>Whether you’re hiring for a role or need a website built, I’d like to hear from you.</Sub>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {/* For clients: bright card */}
        <Card glow="rgba(255,255,255,.35)" className="bg-grad text-black shadow-[0_30px_60px_-30px_rgba(0,200,83,.7)] hover:shadow-[0_40px_70px_-28px_rgba(0,200,83,.9)]">
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute -bottom-6 -right-6 size-48 fill-none stroke-black stroke-[1.2] opacity-[.12] transition duration-500 [stroke-linecap:round] [stroke-linejoin:round] group-hover/k:-translate-x-2 group-hover/k:-translate-y-2 group-hover/k:rotate-6 group-hover/k:opacity-25" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01" /></svg>
          <span className="relative mb-6 w-fit rounded-full bg-black px-3.5 py-1 text-[13px] font-bold text-white">For clients</span>
          <h3 className="relative mb-3 font-display text-[32px] font-extrabold leading-[1.05] md:text-[38px]">I need a website</h3>
          <p className="relative mb-8 max-w-[40ch] text-black/75">Tell me about your project. You get a free quote and a clear plan within one business day.</p>
          <div className="relative mt-auto flex flex-wrap gap-3">
            <a href={mail("Free quote request")} className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3.5 font-bold text-white transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-10px_rgba(0,0,0,.6)] active:scale-95">
              Get a free quote
              <svg viewBox="0 0 24 24" className={`${icon} size-4 transition duration-300 group-hover/k:translate-x-1`} aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
            <a href="#pricing" className="inline-flex items-center rounded-full border-2 border-black px-6 py-3 font-bold transition duration-200 hover:-translate-y-0.5 hover:bg-black hover:text-white active:scale-95">See pricing</a>
          </div>
        </Card>

        {/* For employers: dark card */}
        <Card delay={120} glow="rgba(0,200,83,.28)" className="on-dark border border-[#1d2a21] bg-black text-white hover:border-brand hover:shadow-[0_30px_60px_-30px_rgba(0,200,83,.55)]">
          <span aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 15% 0%,rgba(0,200,83,.4),transparent 55%)" }} />
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute -bottom-6 -right-6 size-48 fill-none stroke-[#00c853] stroke-[1.2] opacity-[.15] transition duration-500 [stroke-linecap:round] [stroke-linejoin:round] group-hover/k:-translate-x-2 group-hover/k:-translate-y-2 group-hover/k:rotate-6 group-hover/k:opacity-35" aria-hidden="true"><path d="M3 8h18v12H3zM8 8V5h8v3" /></svg>
          <span className="relative mb-6 w-fit rounded-full bg-grad px-3.5 py-1 text-[13px] font-bold text-black">For employers</span>
          <h3 className="relative mb-3 font-display text-[32px] font-extrabold leading-[1.05] md:text-[38px]">I’m hiring for a role</h3>
          <p className="relative mb-8 max-w-[40ch] text-[#aab1ab]">I’m open to full-time and contract roles. Read my experience, save my resume, or email me to arrange an interview.</p>
          <div className="relative mt-auto flex flex-wrap gap-3">
            <a href={mail("Job opportunity")} className="btn">Email me</a>
            <PrintButton className="btn btn-ghost">Save resume as PDF</PrintButton>
          </div>
        </Card>
      </div>

      {/* Email line with copy button */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-line bg-soft p-4 sm:rounded-full sm:py-3 sm:pl-7 sm:pr-3">
        <p className="flex items-center gap-3 text-mute">
          <span className="relative grid size-2.5 place-items-center" aria-hidden="true"><i className="absolute inset-0 animate-ping-green rounded-full motion-reduce:animate-none" /><i className="size-2.5 rounded-full bg-brand" /></span>
          Or write to me directly:
          <a href={mail("Hello")} className="font-bold text-ink underline decoration-brand decoration-2 underline-offset-4 transition hover:text-deep">{profile.email}</a>
        </p>
        <button type="button" onClick={copy} aria-live="polite" className="inline-flex items-center gap-2 rounded-full border-2 border-line px-5 py-2 text-sm font-bold transition duration-200 hover:border-transparent hover:bg-grad hover:text-black active:scale-95">
          <svg viewBox="0 0 24 24" className={`${icon} size-4`} aria-hidden="true">{copied ? <path d="M5 12l5 5 9-10" /> : <><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 012-2h9" /></>}</svg>
          {copied ? "Copied!" : "Copy email"}
        </button>
      </div>
    </Section>
  );
}