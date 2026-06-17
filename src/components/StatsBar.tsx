"use client";

import { useEffect, useRef, useState } from "react";

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

const stats: Stat[] = [
  { value: 500, suffix: "+", label: "Members" },
  { value: 20, suffix: "+", label: "Countries" },
  { value: 12, suffix: "×", label: "Webinars / year" },
];

function useCounter(target: number) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1400;
          const steps = 50;
          const increment = target / steps;
          let current = 0;
          const interval = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(interval);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return { count, ref };
}

function StatDisplay({
  stat,
  numberColor,
  labelColor,
  numberRef,
}: {
  stat: Stat;
  numberColor: string;
  labelColor: string;
  numberRef?: React.RefObject<HTMLSpanElement | null>;
}) {
  const { count, ref } = useCounter(stat.value);
  return (
    <div ref={ref} className="flex flex-col items-center gap-1">
      <span ref={numberRef} className={`text-[3.12rem] font-extrabold leading-none ${numberColor}`}>
        {count}
        {stat.suffix}
      </span>
      <span className={`text-xs font-semibold uppercase tracking-wider ${labelColor}`}>
        {stat.label}
      </span>
    </div>
  );
}

export default function StatsBar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const firstNumberRef = useRef<HTMLSpanElement>(null);
  const [overlap, setOverlap] = useState(65);

  useEffect(() => {
    const measure = () => {
      if (!containerRef.current || !firstNumberRef.current) return;
      const containerTop = containerRef.current.getBoundingClientRect().top;
      const numRect = firstNumberRef.current.getBoundingClientRect();
      const numMidRelative = numRect.top + numRect.height / 2 - containerTop;
      setOverlap(Math.round(numMidRelative));
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative z-10 py-10 px-6 sm:px-12 lg:px-20"
      style={{ marginTop: `-${overlap}px` }}
    >
      {/* Base layer: cream numbers — on dark hero background */}
      <div className="flex flex-wrap justify-center gap-12 sm:gap-24">
        {stats.map((stat, i) => (
          <StatDisplay
            key={stat.label}
            stat={stat}
            numberColor="text-[#FAF9F7]"
            labelColor="text-[#FAF9F7]/60"
            numberRef={i === 0 ? firstNumberRef : undefined}
          />
        ))}
      </div>

      {/* Top layer: purple numbers — clipped to light About area */}
      <div
        className="absolute inset-0 py-10 px-6 sm:px-12 lg:px-20 overflow-hidden"
        style={{ clipPath: `inset(${overlap}px 0px 0px 0px)` }}
        aria-hidden="true"
      >
        <div className="flex flex-wrap justify-center gap-12 sm:gap-24">
          {stats.map((stat) => (
            <StatDisplay
              key={stat.label}
              stat={stat}
              numberColor="text-[#9B6BFF]"
              labelColor="text-[#1C1C2A]/50"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
