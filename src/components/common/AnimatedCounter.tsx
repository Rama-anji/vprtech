"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function AnimatedCounter({ target, suffix = "", colorClass = "text-cyan-400" }: { target: number; suffix?: string; colorClass?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { damping: 24, stiffness: 90 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) {
      motionValue.set(target);
    }
  }, [inView, motionValue, target]);

  useEffect(() => {
    return spring.on("change", (latest) => setDisplay(Math.max(0, Math.round(latest))));
  }, [spring]);

  return (
    <div ref={ref} className="text-center">
      <div className={`text-4xl md:text-5xl font-bold tabular-nums ${colorClass}`}>
        {display}+
        {suffix && <span className="text-lg">{suffix}</span>}
      </div>
    </div>
  );
}
