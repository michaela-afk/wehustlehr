const channels = [
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M6.5 13.5C6.5 14.328 5.828 15 5 15s-1.5-.672-1.5-1.5.672-1.5 1.5-1.5h1.5v1.5zm.75 0c0-.828.672-1.5 1.5-1.5s1.5.672 1.5 1.5V19c0 .828-.672 1.5-1.5 1.5S6.5 19.828 6.5 19v-5.5zM10.5 6.5C10.5 5.672 11.172 5 12 5s1.5.672 1.5 1.5S12.828 8 12 8h-1.5V6.5zm-.75 0c0 .828-.672 1.5-1.5 1.5S6.75 7.328 6.75 6.5V5c0-.828.672-1.5 1.5-1.5s1.5.672 1.5 1.5v1.5zM13.5 10.5c0-.828.672-1.5 1.5-1.5s1.5.672 1.5 1.5-.672 1.5-1.5 1.5H13.5v-1.5zm-.75 0c0 .828-.672 1.5-1.5 1.5S9.75 11.328 9.75 10.5V5c0-.828.672-1.5 1.5-1.5s1.5.672 1.5 1.5v5.5zM17.5 13.5c0 .828.672 1.5 1.5 1.5s1.5-.672 1.5-1.5-.672-1.5-1.5-1.5H17.5v1.5zm.75 0c0-.828.672-1.5 1.5-1.5s1.5.672 1.5 1.5V19c0 .828-.672 1.5-1.5 1.5s-1.5-.672-1.5-1.5v-5.5z"
          fill="#1C1C2A"
        />
        <rect x="8.75" y="8.75" width="6.5" height="6.5" rx="1.5" fill="#1C1C2A" />
      </svg>
    ),
    title: "Slack",
    description:
      "Where the real conversations happen. Join topic-based channels, ask questions, share wins, and connect with HR people from around the world.",
    cta: "Join the conversation",
    href: "#join",
    external: false,
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"
          stroke="#1C1C2A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="2"
          y="9"
          width="4"
          height="12"
          stroke="#1C1C2A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="4"
          cy="4"
          r="2"
          stroke="#1C1C2A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "LinkedIn",
    description:
      "Follow We Hustle HR on LinkedIn for community highlights, HR insights, event announcements, and posts worth sharing with your network.",
    cta: "Follow us",
    href: "#",
    external: true,
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
          stroke="#1C1C2A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points="22,6 12,13 2,6"
          stroke="#1C1C2A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Newsletter",
    description:
      "One email a month. Practical tips, curated reads, community news, and upcoming events — everything that's actually worth your time.",
    cta: "Subscribe",
    href: "#join",
    external: false,
  },
];

export default function Channels() {
  return (
    <section id="community" className="bg-[#FFD84D] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1C1C2A] leading-tight">
            Pick your channel
          </h2>
          <div
            className="mt-3 mx-auto h-[5px] rounded-full"
            style={{ background: "#1C1C2A", width: 80 }}
          />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {channels.map((channel) => (
            <div
              key={channel.title}
              className="bg-[#FAF9F7] rounded-2xl p-8 flex flex-col gap-5 shadow-sm"
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: "#FFD84D" }}
              >
                {channel.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-[#1C1C2A]">
                {channel.title}
              </h3>

              {/* Description */}
              <p className="text-[#1C1C2A]/70 leading-relaxed text-base flex-1">
                {channel.description}
              </p>

              {/* CTA */}
              <a
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                className="inline-block bg-[#1C1C2A] text-[#FAF9F7] text-sm font-semibold px-6 py-3 rounded-full hover:bg-[#2e2e44] transition-colors duration-200 text-center"
              >
                {channel.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
