import { Section, Heading, Sub } from "./ui";
import PrintButton from "./PrintButton";
import { profile } from "@/data/content";

export default function Contact() {
  const mail = (subject) => `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;
  return (
    <Section id="contact" noPrint>
      <Heading>Let’s work together</Heading>
      <Sub>Whether you’re hiring for a role or need a website built, I’d like to hear from you.</Sub>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[20px] border border-line bg-soft p-7 md:p-9">
          <h3 className="mb-2.5 font-display text-[28px] font-extrabold">I need a website</h3>
          <p className="mb-6 text-mute">Tell me about your project. You get a free quote and a clear plan within one business day.</p>
          <div className="flex flex-wrap gap-2">
            <a href={mail("Free quote request")} className="btn">Get a free quote</a>
            <a href="#pricing" className="btn btn-ghost">See pricing</a>
          </div>
        </div>
        <div className="on-dark rounded-[20px] border border-[#1d2a21] bg-black p-7 text-white md:p-9" style={{ backgroundImage: "radial-gradient(circle at 15% 0%,rgba(0,200,83,.4),transparent 55%)" }}>
          <h3 className="mb-2.5 font-display text-[28px] font-extrabold">I’m hiring for a role</h3>
          <p className="mb-6 text-[#aab1ab]">I’m open to full-time and contract roles. Read my experience, save my resume, or email me to arrange an interview.</p>
          <div className="flex flex-wrap gap-2">
            <a href={mail("Job opportunity")} className="btn">Email me</a>
            <PrintButton className="btn btn-ghost">Save resume as PDF</PrintButton>
          </div>
        </div>
      </div>
    </Section>
  );
}
