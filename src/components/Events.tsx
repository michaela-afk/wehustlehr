const monthlyItems = [
  {
    title: "Live webinars",
    body: "1–2 sessions with HR experts and practitioners.",
  },
  {
    title: "Fresh articles",
    body: "Covering the latest HR trends, ideas and best practices.",
  },
  {
    title: "Daily conversations",
    body: "Tips and peer support inside our community space.",
  },
  {
    title: "Practical case studies",
    body: "Real HR examples you can learn from and apply.",
  },
  {
    title: "Networking",
    body: "Opportunities to connect with HR professionals from around the world.",
  },
  {
    title: "In-person meetups",
    body: "Strengthen relationships beyond the screen.",
  },
];

export default function Events() {
  return (
    <section id="events" className="bg-[#FAF9F7] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold bg-[linear-gradient(135deg,#1C1C2A_0%,#4A3D7A_40%,#9B6BFF_100%)] bg-clip-text text-transparent leading-tight">
            Every month you&apos;ll get
          </h2>
        </div>

        {/* Monthly value cards */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {monthlyItems.map((item) => (
            <li
              key={item.title}
              className="bg-[#FDFAF0] rounded-2xl p-7 shadow-md flex flex-col gap-3 transition-all duration-200 ease-out hover:-translate-y-2 hover:shadow-xl"
            >
              <span
                aria-hidden="true"
                className="w-9 h-9 rounded-full text-base font-bold flex items-center justify-center bg-[linear-gradient(135deg,#1C1C2A_0%,#4A3D7A_40%,#9B6BFF_100%)] text-[#FDFAF0]"
              >
                ✓
              </span>
              <h3 className="text-lg font-bold text-[#1C1C2A]">
                {item.title}
              </h3>
              <p className="text-[#1C1C2A]/65 leading-relaxed text-base">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
