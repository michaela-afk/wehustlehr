const benefits = [
  {
    title: "A place to ask, share, and learn",
    body: "Get support, exchange experiences, and join conversations with HR professionals facing the same challenges as you.",
  },
  {
    title: "Ideas from across the HR world",
    body: "Discover practical insights, fresh perspectives, and lessons learned from HR professionals across industries and countries.",
  },
  {
    title: "Your global HR network",
    body: "Meet peers online and in person, expand your perspective, and build connections that last far beyond a single event.",
  },
];

export default function Benefits() {
  return (
    <section id="benefits" className="bg-[#FFD84D] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1C1C2A] leading-tight">
            Why people join
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-2xl p-8 flex flex-col gap-4"
              style={{
                background: "#ffffff",
                borderTopColor: "#ffffff",
              }}
            >
              <h3 className="text-xl font-bold text-[#1C1C2A]">
                {benefit.title}
              </h3>
              <p className="text-[#1C1C2A]/70 leading-relaxed text-base">
                {benefit.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
