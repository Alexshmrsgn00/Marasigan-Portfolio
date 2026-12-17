"use client";
import { useEffect, useRef, useState } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { SiUpwork } from "react-icons/si";
import { profile } from "@/data/content";

// Replace YOUR-USERNAME with your Instagram username.
const links = [
  ["LinkedIn", FaLinkedinIn, "https://www.linkedin.com/in/alexandra-marasigan-5770b01a6/"],
  ["Upwork", SiUpwork, "https://www.upwork.com/freelancers/~01efef6e22aa5b7652?mp_source=share"],
  ["GitHub", FaGithub, "https://github.com/Alexshmrsgn00"],
  ["Facebook", FaFacebookF, "https://www.facebook.com/zandramarasigan/"],
  ["Instagram", FaInstagram, "https://www.instagram.com/alexshmrsgn?lqvp=MTNmNHE4ejlrcjNuaA%3D%3D&utm_source=qr"],
];

const nav = [["Experience", "#experience"], ["Services", "#services"], ["How it works", "#how"], ["Pricing", "#pricing"], ["Contact", "#contact"]];

export default function Footer() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The glow and the lit-up grid follow the mouse across the footer.
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const rise = "data-[in=false]:opacity-0 data-[in=true]:animate-rise motion-reduce:data-[in=false]:opacity-100 motion-reduce:data-[in=true]:animate-none";

  return (
    // Full width: spans the whole screen even when placed inside a centered container.
    <footer
      ref={ref}
      data-in={seen}
      onMouseMove={move}
      className="group/f relative left-1/2 mt-20 w-screen -translate-x-1/2 overflow-hidden rounded-t-[32px] bg-bg text-ink md:rounded-t-[56px] print:hidden"
      // White footer: these colors replace the dark-theme colors for everything inside it.
      style={{
        "--bg": "#ffffff",
        "--ink": "#0b0f0c",
        "--mute": "#5a655d",
        "--line": "#dde4df",
        "--soft": "#f3f6f3",
        "--deep": "#00913a",
        backgroundImage: "radial-gradient(ellipse 70% 90% at 50% 110%,rgba(0,200,83,.16),transparent 70%)",
      }}
    >
      {/* gradient line on top */}
      <div aria-hidden="true" className="relative z-10 h-1 w-full bg-[linear-gradient(90deg,#00c853,#c6f600)]" />

      {/* faint grid, the same idea as the hero, fading out toward the bottom */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(0,0,0,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.05)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(180deg,#000,transparent_75%)]" />

      {/* mouse effect: a soft green glow, and the grid lines light up green around the cursor */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/f:opacity-100 max-md:hidden" style={{ background: "radial-gradient(460px circle at var(--mx,50%) var(--my,50%),rgba(0,200,83,.16),transparent 70%)" }} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(0,200,83,.55)_1px,transparent_1px),linear-gradient(90deg,rgba(0,200,83,.55)_1px,transparent_1px)] opacity-0 transition-opacity duration-500 [background-size:48px_48px] [mask-image:radial-gradient(230px_circle_at_var(--mx,50%)_var(--my,50%),#000,transparent_70%)] group-hover/f:opacity-100 max-md:hidden" />

      <div className="relative mx-auto max-w-[1080px] px-6 pt-16">
        {/* call to action + social icons */}
        <div className={`flex flex-col items-start justify-between gap-10 md:flex-row md:items-center ${rise}`}>
          <div>
            <p className="font-display text-3xl font-extrabold leading-tight md:text-4xl">
              {profile.name}
              <span className="bg-grad bg-clip-text text-transparent">.</span>
            </p>
            <p className="mt-2 max-w-[36ch] text-mute">Web developer based in {profile.location}. Open to freelance projects and full-time roles.</p>
            <a href={`mailto:${profile.email}?subject=${encodeURIComponent("Free quote request")}`} className="btn mt-6">Get a free quote</a>
          </div>

          <ul className="flex shrink-0 gap-2.5 sm:gap-3" aria-label="My profiles">
            {links.map(([label, Icon, href]) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group/s relative grid size-14 place-items-center sm:size-[72px] rounded-full border-2 border-line bg-bg transition duration-300 hover:-translate-y-1.5 hover:rotate-6 hover:border-transparent hover:bg-grad hover:text-black hover:shadow-[0_14px_28px_-12px_rgba(0,200,83,.8)] active:scale-90"
                >
                  <Icon className="size-6 sm:size-8" aria-hidden="true" />
                  <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-xs font-bold text-bg opacity-0 transition duration-200 group-hover/s:translate-y-0 group-hover/s:opacity-100 group-focus-visible/s:translate-y-0 group-focus-visible/s:opacity-100">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* quick links */}
      <nav aria-label="Footer" className={`relative mx-auto mt-14 max-w-[1080px] px-6 ${rise}`}>
        <ul className="flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6 font-bold">
          {nav.map(([label, href]) => (
            <li key={label}>
              <a href={href} className="bg-[linear-gradient(#00c853,#00c853)] bg-[length:0_2px] bg-[position:0_100%] bg-no-repeat pb-1 transition-[background-size,color] duration-300 hover:bg-[length:100%_2px] hover:text-deep">{label}</a>
            </li>
          ))}
        </ul>
      </nav>

      {/* bottom bar */}
      <div className="relative mx-auto mt-6 max-w-[1080px] px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pb-[170px] pt-6 text-sm text-mute md:pb-[120px]">
          <p>© {new Date().getFullYear()} {profile.name} · Web developer based in {profile.location}</p>
          <a href="#" className="group/t inline-flex items-center gap-2 font-bold text-ink transition hover:text-deep">
            Back to top
            <span className="grid size-9 place-items-center rounded-full border-2 border-line transition duration-300 group-hover/t:-translate-y-1 group-hover/t:border-transparent group-hover/t:bg-grad group-hover/t:text-black">
              <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}