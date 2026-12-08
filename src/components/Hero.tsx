const TYPED_WORD = "Together.";
const TYPE_START_DELAY = 0.5; // seconds before typing begins
const TYPE_LETTER_INTERVAL = 0.07; // seconds between letters

export default function Hero() {
  return (
    <section id="hero" className="bg-[linear-gradient(135deg,#1C1C2A_0%,#4A3D7A_40%,#9B6BFF_100%)] pt-[9.6rem] pb-24">
      {/* Text block */}
      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col items-center text-center">
        {/* Headline */}
        <h1 className="text-[4.32rem] sm:text-[5.4rem] lg:text-[6.48rem] font-extrabold text-[#FAF9F7] leading-[1.06] tracking-tight mb-14 whitespace-nowrap">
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
        <p className="text-lg sm:text-xl text-[#FDFAF0] font-semibold leading-relaxed mb-20 max-w-[56rem]">
          Connect with HR professionals from around the world, exchange practical know-how, learn from real experiences, and become part of a community that helps you grow faster.
        </p>

        {/* CTA */}
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLScdIckj9-RwOMc7Wqe7Q6TSQgZYGhYVtg6V3TNm5HD5cBULQg/viewform"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#FFD84D] text-[#1C1C2A] text-sm font-bold px-8 py-4 rounded-full hover:bg-[#f5ce3a] transition-colors duration-200"
        >
          Join the community
        </a>

        {/* Superpowered by Sloneek */}
        <a
          href="https://sloneek.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-12 text-sm font-medium text-[#FDFAF0]/60 hover:text-[#FDFAF0]/90 transition-colors duration-200"
        >
          Superpowered by sloneek.com
        </a>
      </div>
    </section>
  );
}
