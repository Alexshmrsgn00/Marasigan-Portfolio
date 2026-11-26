"use client";
import { useEffect, useRef } from "react";

// Glowing shooting stars that fire while the visitor scrolls.
export default function Sky() {
  const ref = useRef(null);

  useEffect(() => {
    const sky = ref.current;
    if (!sky || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = window.scrollY, lastTime = 0;

    const star = (dir) => {
      if (sky.children.length > 8) return;
      const el = document.createElement("i");
      const dist = 380 + Math.random() * 160;
      const s = (n, v) => el.style.setProperty(n, v);
      s("--x", Math.random() * innerWidth * 0.9 + "px");
      s("--y", Math.random() * innerHeight * 0.8 + "px");
      s("--l", 110 + Math.random() * 90 + "px");
      s("--r", dir > 0 ? "35deg" : "215deg");
      s("--dx", dir * dist + "px");
      s("--dy", dir * dist * 0.7 + "px");
      el.addEventListener("animationend", () => el.remove());
      sky.appendChild(el);
    };

    const onScroll = () => {
      const now = Date.now(), y = window.scrollY, delta = y - last;
      last = y;
      if (Math.abs(delta) < 4 || now - lastTime < 260) return;
      lastTime = now;
      const count = Math.abs(delta) > 60 ? 2 : 1;
      for (let k = 0; k < count; k++) setTimeout(() => star(Math.sign(delta)), k * 140);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <div ref={ref} aria-hidden="true" className="sky pointer-events-none fixed inset-0 -z-10 overflow-hidden motion-reduce:hidden print:hidden" />;
}
