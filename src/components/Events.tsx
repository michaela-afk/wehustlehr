const eventTypes = [
  {
    title: "Meetups",
    body: "Join local gatherings to meet fellow HR professionals, exchange ideas, and build meaningful connections face to face.",
  },
  {
    title: "Online Webinars",
    body: "Learn from practitioners, industry experts, and community members sharing real experiences and practical insights.",
  },
  {
    title: "Slack Community",
    body: "Stay connected between events. Ask questions, share challenges, exchange ideas, and learn from HR professionals across industries and countries.",
  },
];

export default function Events() {
  return (
    <section id="events" className="bg-[#FAF9F7] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1C1C2A] leading-tight">
            Meet, learn, and grow
          </h2>
          <div
            className="mt-3 mx-auto h-[5px] rounded-full"
            style={{ background: "#FFD84D", width: 80 }}
          />
        </div>

        {/* Intro body */}
        <p className="text-center text-lg sm:text-xl text-[#1C1C2A]/70 leading-relaxed max-w-2xl mx-auto mb-14">
          Whether you prefer in-person conversations, live learning, or daily discussions online, there are plenty of ways to connect with HR professionals from around the world.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {eventTypes.map((event) => (
            <div
              key={event.title}
              className="bg-white border border-[#1C1C2A]/10 rounded-2xl p-8 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div
                className="w-10 h-1 rounded-full"
                style={{ background: "#9B6BFF" }}
              />
              <h3 className="text-xl font-bold text-[#1C1C2A]">
                {event.title}
              </h3>
              <p className="text-[#1C1C2A]/65 leading-relaxed text-base">
                {event.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
