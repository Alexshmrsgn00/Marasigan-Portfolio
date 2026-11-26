import { nav, profile } from "@/data/content";

const link = "hidden pb-1 font-medium transition-[background-size] duration-300 md:inline bg-[linear-gradient(135deg,#00c853,#c6f600)] bg-[length:0_3px] bg-[position:0_100%] bg-no-repeat hover:bg-[length:100%_3px]";

export default function Nav() {
  return (
    <nav className="sticky top-0 z-40 flex items-center justify-between bg-bg/90 py-5 backdrop-blur-md print:hidden">
      <a href="#home" className="font-display text-xl font-extrabold">{profile.short}</a>
      <div className="flex items-center gap-6">
        {nav.map(([label, href]) => (
          <a key={href} href={href} className={link}>{label}</a>
        ))}
        <a href="#contact" className="btn">Get a free quote</a>
      </div>
    </nav>
  );
}
