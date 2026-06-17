export default function JoinCTA() {
  return (
    <section id="join" className="bg-[#9B6BFF] py-28 px-6">
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-8">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
          Ready to find your HR people?
        </h2>

        {/* Body */}
        <p className="text-lg sm:text-xl text-white/80 leading-relaxed max-w-xl">
          Join a global community of HR professionals who share openly, learn continuously, and grow together.
        </p>

        {/* Primary CTA */}
        <a
          href="#"
          className="inline-block bg-[#FAF9F7] text-[#1C1C2A] text-lg font-bold px-12 py-4 rounded-full shadow-lg hover:bg-white hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
        >
          Join the community
        </a>
      </div>
    </section>
  );
}
