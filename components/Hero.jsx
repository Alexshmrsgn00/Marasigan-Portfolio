import PrintButton from "./PrintButton";

const bars = [30, 46, 40, 62, 55, 78, 70, 94];
const kpis = [["Years building", "6"], ["Sites maintained", "500+"], ["Delivery", "On time"]];
const stack = ["React", "Next.js", "PHP", "MySQL", "Tailwind"];

export default function Hero() {
  return (
    <header id="home" className="grid items-center gap-12 pb-20 pt-12 md:grid-cols-[1.05fr_1fr] print:block print:pb-6 print:pt-0">
      <div>
        <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-line bg-soft px-4 py-1.5 text-sm print:hidden">
          <i className="size-[9px] animate-ping-green rounded-full bg-brand motion-reduce:animate-none" />
          Open to full-time roles and freelance projects
        </div>
        <h1 className="font-display text-[clamp(40px,6vw,72px)] font-extrabold leading-[1.05] tracking-tight">
          Hi, I’m Alexandra. I build websites people remember.
        </h1>
        <p className="my-6 max-w-[46ch] text-mute">
          I’m a web developer with 7 years of experience building fast, clean sites and data dashboards with React, Next.js, PHP and MySQL.
        </p>
        <div className="flex flex-wrap gap-3 print:hidden">
          <a href="#contact" className="btn">Get a free quote</a>
          <PrintButton className="btn btn-ghost">Save resume as PDF</PrintButton>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-[#1d2a21] bg-black p-4 text-white shadow-[0_24px_60px_-24px_rgba(0,200,83,.55)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_34px_70px_-24px_rgba(0,200,83,.75)] print:hidden" aria-label="Sample analytics dashboard">
        <span className="absolute inset-x-0 top-0 h-[3px] bg-grad" />
        <div className="mb-3.5 flex gap-1.5">
          <i className="size-2.5 rounded-full bg-brand" /><i className="size-2.5 rounded-full bg-[#2b332d]" /><i className="size-2.5 rounded-full bg-[#2b332d]" />
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {kpis.map(([label, value]) => (
            <div key={label} className="rounded-xl border border-[#26302a] p-3 transition hover:border-brand hover:bg-brand/10">
              <small className="text-xs text-[#9aa39c]">{label}</small>
              <strong className="block font-display text-2xl font-bold text-brand">{value}</strong>
            </div>
          ))}
        </div>
        <div className="mb-1.5 mt-4 flex h-[150px] items-end gap-2 border-b border-[#26302a]" aria-hidden="true">
          {bars.map((h, i) => (
            <span
              key={i}
              style={{ height: `${h}%`, animationDelay: `${i * 70}ms`, ...(i % 2 ? { backgroundImage: "linear-gradient(to top,#00c853,#c6f600)" } : {}) }}
              className={`flex-1 origin-bottom animate-grow rounded-t-md transition hover:brightness-125 motion-reduce:animate-none ${i % 2 ? "" : "bg-white/90"}`}
            />
          ))}
        </div>
        <div className="flex justify-between text-xs text-[#9aa39c]"><span>Your traffic</span><span>after a rebuild</span></div>
        <div className="mt-3.5 flex flex-wrap gap-2">
          {stack.map((t) => (
            <em key={t} className="rounded-full border border-[#26302a] px-3 py-0.5 text-[13px] not-italic transition hover:border-transparent hover:bg-grad hover:text-black">{t}</em>
          ))}
        </div>
      </div>
    </header>
  );
}
