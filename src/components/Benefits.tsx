"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    title: "Join the community",
    body: "Sign up in less than a minute and become part of a global network of HR professionals.",
    href: "https://docs.google.com/forms/d/e/1FAIpQLScdIckj9-RwOMc7Wqe7Q6TSQgZYGhYVtg6V3TNm5HD5cBULQg/viewform",
  },
  {
    title: "Get connected",
    body: "You'll receive an invitation to our community space, where members ask questions, share ideas and help each other every day through moderated discussions and dedicated topic channels.",
  },
  {
    title: "Stay inspired",
    body: "Get regular updates about upcoming webinars, meetups and community events straight to your inbox.",
  },
];

const STEP_DELAY = 0.3; // seconds between each element appearing

export default function Benefits() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const reveal = `transition-all duration-500 ease-out motion-reduce:transition-none ${
    visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
  }`;

  return (
    <section id="benefits" className="bg-[#FFD84D] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1C1C2A] leading-tight">
            How it works
          </h2>
        </div>

        {/* Steps */}
        <div
          ref={containerRef}
          className="flex flex-col md:flex-row items-center md:items-stretch"
        >
          {steps.map((step, i) => (
            <div key={step.title} className="contents">
              {i > 0 && (
                <div
                  aria-hidden="true"
                  className={`text-3xl font-extrabold text-[#1C1C2A] my-4 md:my-0 md:mx-3 md:self-center md:-rotate-90 ${reveal}`}
                  style={{ transitionDelay: `${(i * 2 - 1) * STEP_DELAY}s` }}
                >
                  ↓
                </div>
              )}
              {step.href ? (
                <a
                  href={step.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full md:flex-1 bg-[#FDFAF0] rounded-2xl p-8 flex flex-col gap-3 text-center transition-all duration-200 ease-out hover:-translate-y-2 hover:shadow-xl ${reveal}`}
                  style={{ transitionDelay: `${i * 2 * STEP_DELAY}s` }}
                >
                  <div className="mx-auto w-10 h-10 rounded-full bg-[#9B6BFF] text-[#FDFAF0] text-lg font-bold flex items-center justify-center">
                    {i + 1}
                  </div>
                  <h3 className="text-xl font-bold text-[#1C1C2A]">
                    {step.title}
                  </h3>
                  <p className="text-[#1C1C2A]/70 leading-relaxed text-base">
                    {step.body}
                  </p>
                </a>
              ) : (
                <div
                  className={`w-full md:flex-1 bg-[#FDFAF0] rounded-2xl p-8 flex flex-col gap-3 text-center ${reveal}`}
                  style={{ transitionDelay: `${i * 2 * STEP_DELAY}s` }}
                >
                  <div className="mx-auto w-10 h-10 rounded-full bg-[#9B6BFF] text-[#FDFAF0] text-lg font-bold flex items-center justify-center">
                    {i + 1}
                  </div>
                  <h3 className="text-xl font-bold text-[#1C1C2A]">
                    {step.title}
                  </h3>
                  <p className="text-[#1C1C2A]/70 leading-relaxed text-base">
                    {step.body}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
