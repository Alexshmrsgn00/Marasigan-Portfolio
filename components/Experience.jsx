import { Section, Heading } from "./ui";
import PrintButton from "./PrintButton";
import { skills, jobs } from "@/data/content";

export default function Experience() {
  return (
    <Section id="experience">
      <div className="grid gap-10 md:grid-cols-2 md:gap-14">
        <div>
          <Heading>Tools I work with</Heading>
          <div className="mt-7 flex flex-wrap gap-2.5">
            {skills.map((s) => (
              <span key={s} className="rounded-full border border-line bg-soft px-[18px] py-2 text-[15px] transition duration-200 hover:-translate-y-0.5 hover:border-transparent hover:bg-grad hover:text-black">{s}</span>
            ))}
          </div>
        </div>
        <div>
          <Heading>Where I’ve worked</Heading>
          <ol className="mt-7 border-l-2 border-line pl-[26px]">
            {jobs.map((j) => (
              <li key={j.role + j.when} className="relative pb-[30px] last:pb-0 before:absolute before:-left-[33px] before:top-[5px] before:size-3 before:rounded-full before:bg-grad before:transition before:duration-200 hover:before:scale-150 hover:before:shadow-[0_0_0_5px_rgba(0,200,83,.25)]">
                <time className="text-sm font-bold text-deep">{j.when}</time>
                <h3 className="my-0.5 font-display text-xl font-extrabold leading-tight">{j.role}</h3>
                <span className="text-mute">{j.org}</span>
                {j.note && <p className="mt-1.5 text-[15px] text-mute">{j.note}</p>}
              </li>
            ))}
          </ol>
          <PrintButton className="btn btn-ghost mt-7 print:hidden">Save resume as PDF</PrintButton>
        </div>
      </div>
    </Section>
  );
}
