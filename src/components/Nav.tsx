"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "About", href: "/#benefits" },
  { label: "Benefits", href: "/#events" },
  { label: "Events", href: "/events" },
  { label: "Blog", href: "/blog" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled ? "bg-[#1C1C2A] shadow-lg" : "bg-transparent shadow-none"
      }`}
    >
      <div className="w-full px-8 sm:px-12 lg:px-16 py-[1.1rem] flex items-center justify-between">
        {/* Logo */}
        <a href="/#hero" aria-label="We Hustle HR — home">
          <img
            src="/logo-cream.svg"
            alt="We Hustle HR"
            style={{ height: 52 }}
          />
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[#FAF9F7]/70 text-sm font-medium hover:text-[#FAF9F7] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScdIckj9-RwOMc7Wqe7Q6TSQgZYGhYVtg6V3TNm5HD5cBULQg/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#9B6BFF] text-[#FDFAF0] text-sm font-semibold px-5 py-2 rounded-full hover:bg-[#8557f5] transition-colors duration-200"
          >
            Join Us
          </a>
        </div>

        {/* Mobile nav */}
        <div className="md:hidden flex items-center gap-3">
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScdIckj9-RwOMc7Wqe7Q6TSQgZYGhYVtg6V3TNm5HD5cBULQg/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#9B6BFF] text-[#FDFAF0] text-sm font-semibold px-4 py-2 rounded-full hover:bg-[#8557f5] transition-colors duration-200"
          >
            Join Us
          </a>
        </div>
      </div>
    </nav>
  );
}
