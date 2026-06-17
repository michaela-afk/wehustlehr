export default function Hero() {
  return (
    <section id="hero" className="bg-[#1C1C2A] pt-[9.6rem] pb-0">
      {/* Text block */}
      <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-16 pb-20 flex flex-col items-center text-center">
        {/* Headline */}
        <h1 className="text-[3.6rem] sm:text-[4.5rem] lg:text-[5.4rem] font-extrabold text-[#FAF9F7] leading-[1.06] tracking-tight mb-[2.535rem] whitespace-nowrap">
          Don&apos;t figure out HR alone.
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-[#FAF9F7]/80 font-semibold leading-relaxed mb-12 max-w-xl">
          A global community for HR professionals who want to share openly, learn continuously, and grow together.
        </p>

        {/* CTA */}
        <a
          href="#join"
          className="inline-block bg-[#FFD84D] text-[#1C1C2A] text-sm font-bold px-8 py-4 rounded-full hover:bg-[#f5ce3a] transition-colors duration-200"
        >
          Join the community
        </a>
      </div>

    </section>
  );
}
