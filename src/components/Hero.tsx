const TESTIMONIALS = [
  "Every session was interesting and relevant, and I especially enjoyed the networking. Thanks for such an amazing event!",
  "I really appreciated everyone sharing their materials. It was incredibly valuable.",
  "It was my first time attending an event like this, and it went really well. Thank you!",
];

const TYPED_WORD = "Together.";
const TYPE_START_DELAY = 0.5; // seconds before typing begins
const TYPE_LETTER_INTERVAL = 0.07; // seconds between letters

export default function Hero() {
  return (
    <section id="hero" className="bg-[linear-gradient(135deg,#1C1C2A_0%,#4A3D7A_40%,#9B6BFF_100%)] min-h-dvh flex flex-col justify-center pt-[9.6rem] pb-0">
      {/* Text block */}
      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-16 pb-[4.32rem] flex flex-col items-center text-center">
        {/* Headline */}
        <h1 className="text-[4.32rem] sm:text-[5.4rem] lg:text-[6.48rem] font-extrabold text-[#FAF9F7] leading-[1.06] tracking-tight mb-[2.376rem] whitespace-nowrap">
          Better HR.{" "}
          <span aria-label={TYPED_WORD} className="text-[#FFD84D]">
            {TYPED_WORD.split("").map((letter, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="type-letter whitespace-pre"
                style={{
                  animationDelay: `${TYPE_START_DELAY + i * TYPE_LETTER_INTERVAL}s`,
                }}
              >
                {letter}
              </span>
            ))}
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-white font-semibold leading-relaxed mb-[4.68rem] max-w-[56rem]">
          Connect with HR professionals from around the world, exchange practical know-how, learn from real experiences, and become part of a community that helps you grow faster.
        </p>

        {/* CTA */}
        <a
          href="#join"
          className="inline-block bg-[#FFD84D] text-[#1C1C2A] text-sm font-bold px-8 py-4 rounded-full hover:bg-[#f5ce3a] transition-colors duration-200"
        >
          Join the community
        </a>

        {/* Social proof */}
        <p className="mt-[78px] text-sm text-white/70 font-medium">
          Trusted by <span className="text-[#FFD84D] font-bold">500+</span> HR
          professionals around the world
        </p>
      </div>

      {/* Testimonials */}
      <div className="w-full max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 pb-10 grid gap-8 md:grid-cols-3">
        {TESTIMONIALS.map((quote) => (
          <blockquote
            key={quote}
            className="text-[0.9375rem] italic font-medium text-white leading-relaxed text-center"
          >
            &ldquo;{quote}&rdquo;
          </blockquote>
        ))}
      </div>

    </section>
  );
}
