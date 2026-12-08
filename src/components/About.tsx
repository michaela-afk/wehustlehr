const situations = [
  "Hiring your next employee?",
  "Introducing AI into HR?",
  "Building performance reviews?",
  "Looking for better onboarding?",
  "Trying to influence leadership?",
  "Scaling your people team?",
];

export default function About() {
  return (
    <section id="about" className="bg-[#FAF9F7] pt-28 pb-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Heading */}
        <div className="inline-block mb-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold bg-[linear-gradient(135deg,#1C1C2A_0%,#4A3D7A_40%,#9B6BFF_100%)] bg-clip-text text-transparent leading-tight">
            Find people who&apos;ve already solved{" "}
            <br className="hidden md:block" />
            the HR challenge you&apos;re facing
          </h2>
        </div>

        {/* Concrete situations — community chat bubbles */}
        <div className="mt-6 mb-[5.18rem] flex flex-wrap justify-center gap-4">
          {situations.map((question, i) => (
            <p
              key={question}
              className={`bg-[#FDFAF0] shadow-md px-6 py-4 text-base sm:text-lg font-semibold text-[#1C1C2A] rounded-2xl transition-all duration-200 ease-out hover:-translate-y-2 hover:scale-105 hover:shadow-xl ${
                i % 2 === 0 ? "hover:-rotate-2" : "hover:rotate-2"
              }`}
            >
              {question}
            </p>
          ))}
        </div>

        {/* Closing */}
        <p className="text-[1.375rem] sm:text-[1.65rem] font-bold text-[#1C1C2A]">
          Ask. Learn. Share. Grow together.
        </p>

      </div>
    </section>
  );
}
