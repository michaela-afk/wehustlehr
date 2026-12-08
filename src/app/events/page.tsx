import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const TYPED_WORD = "Together.";
const TYPE_START_DELAY = 0.5; // seconds before typing begins
const TYPE_LETTER_INTERVAL = 0.07; // seconds between letters

export const metadata: Metadata = {
  title: "Events — We Hustle HR",
  description:
    "Online webinars and in-person meetups for HR professionals — autumn 2026 lineup coming soon.",
};

export default function EventsPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="bg-[linear-gradient(135deg,#1C1C2A_0%,#4A3D7A_40%,#9B6BFF_100%)] min-h-dvh flex flex-col justify-center pt-[9.6rem] pb-20">
          <div className="max-w-3xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col items-center text-center">
            <h1 className="text-[4.32rem] sm:text-[5.4rem] lg:text-[6.48rem] font-extrabold text-[#FAF9F7] leading-[1.06] tracking-tight mb-8 whitespace-nowrap">
              Events.{" "}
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
            <p className="text-lg sm:text-xl text-[#FDFAF0] font-semibold leading-relaxed">
              Our Autumn 2026 events are coming soon.
            </p>
            <p className="text-lg sm:text-xl text-[#FDFAF0] font-semibold leading-relaxed mt-[1.2rem] mb-12 xl:whitespace-nowrap">
              We&apos;re putting the finishing touches on the lineup. Join the
              community to hear about upcoming webinars, meetups and more.
            </p>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLScdIckj9-RwOMc7Wqe7Q6TSQgZYGhYVtg6V3TNm5HD5cBULQg/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#FFD84D] text-[#1C1C2A] text-sm font-bold px-8 py-4 rounded-full hover:bg-[#f5ce3a] transition-colors duration-200"
            >
              Join the community
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
