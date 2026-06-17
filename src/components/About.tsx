export default function About() {
  return (
    <section id="about" className="bg-[#FAF9F7] pt-28 pb-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        {/* Heading with yellow accent underline */}
        <div className="inline-block mb-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1C1C2A] leading-tight">
            Built for HR people
          </h2>
          <div
            className="mt-2 mx-auto h-[6px] rounded-full"
            style={{
              background: "#9B6BFF",
              width: "60%",
            }}
          />
        </div>

        {/* Body */}
        <p className="text-lg sm:text-xl text-[#1C1C2A]/75 leading-relaxed">
          HR is changing fast. New challenges, new expectations, new ways of working.
          <br /><br />
          That&apos;s why we created We Hustle HR — a global community where HR professionals can learn from each other, exchange ideas, and build meaningful connections across companies, industries, and countries.
          <br /><br />
          Because the best growth happens when people learn together.
        </p>

      </div>
    </section>
  );
}
