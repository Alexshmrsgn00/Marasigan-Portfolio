"use client";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/content";

const PH = "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z";
const ML = ["M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "m22 6-10 7L2 6"];
const WA = "M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l1.9-5.4A8.4 8.4 0 1 1 21 11.5z";

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]" aria-hidden="true">
    {[].concat(d).map((p) => <path key={p} d={p} />)}
  </svg>
);

const actions = [
  ["Call", PH, `tel:${profile.tel}`],
  ["WhatsApp", WA, `https://wa.me/${profile.tel.replace("+", "")}`],
  ["Email", ML, `mailto:${profile.email}`],
];
// TODO: add your real profile links
const socials = [["LinkedIn", "in", "https://www.linkedin.com/in/alexandra-marasigan-5770b01a6/"], ["Upwork", "up", "https://www.upwork.com/freelancers/~01efef6e22aa5b7652?mp_source=share"], ["GitHub", "Gh", "https://github.com/Alexshmrsgn00"], ["Facebook", "f", "https://www.facebook.com/zandramarasigan/"]];

export default function PhoneWidget() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const ref = useRef(null);

  // Tap to open on touch screens; tap outside to close.
  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  // Hide while scrolling, show again after 0.8s of idle.
  useEffect(() => {
    let timer;
    const onScroll = () => {
      setHidden(true);
      setOpen(false);
      clearTimeout(timer);
      timer = setTimeout(() => setHidden(false), 800);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); clearTimeout(timer); };
  }, []);

  return (
    <aside ref={ref} tabIndex={0} aria-label="Contact card: let’s talk" data-open={open} data-hidden={hidden}
      onClick={(e) => { if (!e.target.closest("a")) setOpen((o) => !o); }}
      className="pf fixed bottom-0 left-0 z-50 w-[min(90vw,340px)] cursor-pointer outline-none sm:w-[305px] print:hidden">
      <div className="pf-in origin-bottom animate-buzz motion-reduce:animate-none">
        <div className="rounded-t-[38px] border-[5px] border-b-0 border-[#1d2a21] bg-black px-4 pb-16 pt-3 text-center text-sm leading-snug text-white shadow-[0_0_0_1px_#2b332d,0_-14px_44px_-12px_rgba(0,200,83,.6)]">
          <div className="relative flex items-center justify-between px-2 text-[13px] font-bold">
            <span>2:21</span>
            <i className="absolute left-1/2 -top-0.5 h-5 w-[70px] -translate-x-1/2 rounded-xl bg-[#151a16]" />
            <span className="h-[11px] w-[22px] rounded-[3px] bg-white" />
          </div>
          <div className="pf-call mb-2 mt-5 grid h-[46px] place-items-center overflow-hidden">
            <span className="grid size-[46px] place-items-center rounded-full bg-white text-black"><Icon d={PH} /></span>
          </div>
          <div className="inline-block rounded-full bg-[#26302a] px-3.5 py-1 text-[11px] font-bold tracking-widest">LET’S TALK</div>

          <h3 className="mb-1.5 mt-4 font-display text-2xl font-extrabold leading-[1.05]">{profile.name}</h3>
          <p className="mb-3.5 text-[13px] text-[#aab1ab]">Web Developer.</p>
          <div className="grid grid-cols-3 gap-2">
            {actions.map(([label, d, href]) => (
              <a key={label} href={href} className="grid justify-items-center gap-1 rounded-xl bg-[#161d18] px-1 py-2.5 text-xs font-semibold text-brand transition hover:-translate-y-0.5 hover:bg-brand hover:text-black">
                <Icon d={d} />{label}
              </a>
            ))}
          </div>
          <div className="my-3.5 flex justify-center gap-2">
            {socials.map(([label, text, href]) => (
              <a key={label} href={href} aria-label={label} className="grid size-[34px] place-items-center rounded-full bg-white text-[13px] font-extrabold text-black transition hover:scale-110 hover:bg-grad">{text}</a>
            ))}
          </div>
          <ul className="rounded-[14px] bg-[#161d18] px-3 py-1.5 text-left">
            {[["Call", profile.phone, `tel:${profile.tel}`], ["Email", profile.email, `mailto:${profile.email}`], ["Location", profile.location]].map(([label, value, href]) => (
              <li key={label} className="grid gap-px border-b border-[#26302a] py-2 text-[11.5px] text-[#9aa39c] last:border-0">
                {label}
                {href ? <a href={href} className="break-all text-[13.5px] text-brand">{value}</a> : <b className="text-[13.5px] font-medium text-brand">{value}</b>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
