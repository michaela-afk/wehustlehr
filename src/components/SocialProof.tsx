const TESTIMONIALS = [
  "Every session was interesting and relevant, and I especially enjoyed the networking. Thanks for such an amazing event!",
  "I really appreciated everyone sharing their materials. It was incredibly valuable.",
  "It was my first time attending an event like this, and it went really well. Thank you!",
];

export default function SocialProof() {
  return (
    <section className="bg-[#1C1C2A] pt-20 pb-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Trusted by */}
        <p className="text-center text-xl sm:text-2xl text-[#FDFAF0]/80 font-semibold mb-20">
          Trusted by <span className="text-[#FFD84D] font-bold">500+</span> HR
          professionals around the world
        </p>

        {/* Testimonials */}
        <div className="grid gap-10 md:grid-cols-3 items-start">
          {TESTIMONIALS.map((quote) => (
            <div key={quote} className="relative">
              <blockquote className="relative bg-[#FDFAF0] shadow-md rounded-[2.5rem] px-8 py-7 text-[0.9375rem] italic font-medium text-[#1C1C2A] leading-relaxed text-center">
                &ldquo;{quote}&rdquo;
              </blockquote>
              <div className="absolute left-10 -bottom-[7px] w-4 h-4 bg-[#FDFAF0] rotate-45 rounded-sm shadow-md" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
