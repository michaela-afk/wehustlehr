import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const TYPED_WORD = "Together.";
const TYPE_START_DELAY = 0.5; // seconds before typing begins
const TYPE_LETTER_INTERVAL = 0.07; // seconds between letters

const articles = [
  {
    slug: "future-of-jobs-report-2027",
    category: "HR Trends",
    title: "What the Future of Jobs Report 2027 Means for HR",
    excerpt:
      "The World Economic Forum's latest report is full of numbers HR teams can't ignore — from AI's double-edged effect on jobs to a widening training gap. Here's what matters most.",
  },
];

export const metadata: Metadata = {
  title: "Blog — We Hustle HR",
  description:
    "Articles on HR trends, ideas and best practices from the We Hustle HR community.",
};

export default function BlogPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="bg-[linear-gradient(135deg,#1C1C2A_0%,#4A3D7A_40%,#9B6BFF_100%)] pt-[9.6rem] pb-20 px-6">
          <div className="max-w-3xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col items-center text-center">
            <h1 className="text-[4.32rem] sm:text-[5.4rem] lg:text-[6.48rem] font-extrabold text-[#FAF9F7] leading-[1.06] tracking-tight mb-8 whitespace-nowrap">
              Inspire.{" "}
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
            <p className="text-lg sm:text-xl text-[#FDFAF0] font-semibold leading-relaxed max-w-2xl">
              HR trends, ideas and best practices from the We Hustle HR community.
            </p>
          </div>
        </section>

        <section className="bg-[#FAF9F7] py-20 px-6">
          <div className="max-w-3xl mx-auto flex flex-col gap-6">
            {articles.map((article) => (
              <a
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="block bg-[#FDFAF0] rounded-2xl p-8 shadow-md transition-all duration-200 ease-out hover:-translate-y-2 hover:shadow-xl"
              >
                <p className="text-sm text-[#1C1C2A]/50 font-semibold mb-2">
                  {article.category}
                </p>
                <h2 className="text-2xl font-bold text-[#1C1C2A] mb-3">
                  {article.title}
                </h2>
                <p className="text-[#1C1C2A]/70 leading-relaxed">
                  {article.excerpt}
                </p>
                <span className="inline-block mt-4 text-sm font-bold text-[#9B6BFF]">
                  Read article →
                </span>
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
