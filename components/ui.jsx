export function Section({ id, children, noPrint }) {
  return (
    <section id={id} className={`group border-t border-line py-[72px] ${noPrint ? "print:hidden" : "print:py-7"}`}>
      {children}
    </section>
  );
}

export function Heading({ children }) {
  return (
    <h2 className="max-w-[18ch] font-display text-[clamp(30px,4.2vw,46px)] font-extrabold leading-[1.05] tracking-tight after:mt-3.5 after:block after:h-[5px] after:w-16 after:rounded-full after:bg-grad after:transition-all after:duration-400 group-hover:after:w-32">
      {children}
    </h2>
  );
}

export function Sub({ children, className = "" }) {
  return <p className={`mb-9 mt-3.5 max-w-[56ch] text-mute ${className}`}>{children}</p>;
}
