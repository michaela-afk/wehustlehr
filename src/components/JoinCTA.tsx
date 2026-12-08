export default function JoinCTA() {
  return (
    <section id="join" className="bg-[#9B6BFF] py-28 px-6">
      <div className="max-w-5xl mx-auto text-center flex flex-col items-center gap-[2.8rem]">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FDFAF0] leading-tight">
          The smartest HR professionals don&apos;t know everything.{" "}
          <span className="text-[#1C1C2A]">They know who to ask.</span>
        </h2>

        {/* Body */}
        <p className="text-lg sm:text-xl text-[#FDFAF0]/80 leading-relaxed max-w-xl">
          Join a global community of HR professionals who learn from each other, share real experiences and grow together.
        </p>

        {/* Primary CTA */}
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLScdIckj9-RwOMc7Wqe7Q6TSQgZYGhYVtg6V3TNm5HD5cBULQg/viewform"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#FAF9F7] text-[#1C1C2A] text-lg font-bold px-12 py-4 rounded-full shadow-lg hover:bg-[#FDFAF0] hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
        >
          Join the community
        </a>
      </div>
    </section>
  );
}
