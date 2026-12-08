import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "What the Future of Jobs Report 2027 Means for HR — We Hustle HR Blog",
  description:
    "Key numbers, charts and findings from the World Economic Forum's Future of Jobs Report 2027, explained for HR professionals.",
};

/* ---------- Reusable chart/table pieces ---------- */

type BarDatum = { label: string; value: number; approx?: boolean };

function BarChart({
  title,
  unit = "%",
  data,
  tableExtra,
  tableUnit,
}: {
  title: string;
  unit?: string;
  data: BarDatum[];
  tableExtra?: BarDatum[];
  tableUnit?: string;
}) {
  const max = Math.max(...data.map((d) => d.value), ...(tableExtra ?? []).map((d) => d.value));
  const fullTable = [...data, ...(tableExtra ?? [])];

  return (
    <figure className="bg-[#FDFAF0] rounded-2xl p-6 sm:p-8 shadow-md my-10">
      <figcaption className="text-base sm:text-lg font-bold text-[#1C1C2A] mb-6">
        {title}
      </figcaption>
      <div className="flex flex-col gap-3">
        {data.map((d) => (
          <div key={d.label} className="flex items-center gap-3">
            <span className="w-[42%] sm:w-[36%] shrink-0 text-xs sm:text-sm text-[#1C1C2A]/70 leading-tight">
              {d.label}
            </span>
            <div className="flex-1 flex items-center gap-2 min-w-0">
              <div
                className="h-5 bg-[#9B6BFF] rounded-r-full shrink-0"
                style={{ width: `${Math.max((d.value / max) * 100, 4)}%` }}
              />
              <span className="text-xs sm:text-sm font-bold text-[#1C1C2A] tabular-nums whitespace-nowrap">
                {d.approx ? "~" : ""}
                {d.value}
                {unit}
              </span>
            </div>
          </div>
        ))}
      </div>

      {tableExtra && tableExtra.length > 0 && (
        <details className="mt-6">
          <summary className="text-xs sm:text-sm font-semibold text-[#9B6BFF] cursor-pointer select-none">
            View full ranking as a table
          </summary>
          <table className="w-full mt-4 text-xs sm:text-sm border-collapse">
            <tbody>
              {fullTable.map((d, i) => (
                <tr
                  key={d.label}
                  className={i % 2 === 0 ? "bg-[#1C1C2A]/[0.03]" : ""}
                >
                  <td className="py-2 pr-3 text-[#1C1C2A]/80 align-top">
                    {d.label}
                  </td>
                  <td className="py-2 text-right font-bold text-[#1C1C2A] tabular-nums whitespace-nowrap">
                    {d.approx ? "~" : ""}
                    {d.value}
                    {tableUnit ?? unit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      )}
    </figure>
  );
}

function MiniTable({
  title,
  columns,
  rows,
}: {
  title: string;
  columns: string[];
  rows: (string | number)[][];
}) {
  return (
    <figure className="bg-[#FDFAF0] rounded-2xl p-6 sm:p-8 shadow-md my-10 overflow-x-auto">
      <figcaption className="text-base sm:text-lg font-bold text-[#1C1C2A] mb-5">
        {title}
      </figcaption>
      <table className="w-full text-xs sm:text-sm border-collapse min-w-[420px]">
        <thead>
          <tr className="border-b-2 border-[#1C1C2A]/10">
            {columns.map((col, i) => (
              <th
                key={col}
                className={`py-2 font-semibold text-[#1C1C2A]/60 ${
                  i === 0 ? "text-left" : "text-right"
                }`}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className={i % 2 === 0 ? "bg-[#1C1C2A]/[0.03]" : ""}
            >
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`py-2.5 ${j === 0 ? "pr-3 text-[#1C1C2A]/80" : "text-right font-bold text-[#1C1C2A] tabular-nums whitespace-nowrap"}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

function StatTile({ value, label }: { value: string; label: string }) {
  return (
    <div className="bg-[#FDFAF0] rounded-2xl p-6 shadow-md">
      <p className="text-3xl sm:text-4xl font-extrabold text-[#1C1C2A]">
        {value}
      </p>
      <p className="text-sm text-[#1C1C2A]/60 leading-snug mt-1">{label}</p>
    </div>
  );
}

/* ---------- Data (all figures from WEF Future of Jobs Report 2027) ---------- */

const macrotrends: BarDatum[] = [
  { label: "Artificial intelligence (generative and agentic)", value: 60 },
  { label: "Expanding digital infrastructure and connectivity", value: 39 },
  { label: "Increasing cybersecurity and digital trust technologies", value: 37 },
  { label: "Escalation of geopolitical tensions and armed conflicts", value: 34 },
  { label: "Advances in physical automation, robotics and sensing", value: 32 },
  { label: "Ageing and declining working-age populations", value: 32 },
  { label: "Higher interest rates and cost of capital", value: 28 },
];
const macrotrendsExtra: BarDatum[] = [
  { label: "Low and uneven global economic growth", value: 27 },
  { label: "Cloud, edge and compute infrastructure", value: 27 },
  { label: "Growing working-age and youth populations", value: 24 },
  { label: "Rising tariffs and import barriers", value: 24 },
  { label: "Climate adaptation, mitigation and energy regulation", value: 23 },
  { label: "Newer energy technologies", value: 23 },
  { label: "Market concentration of large digital platforms", value: 20 },
  { label: "Industrial policy and state intervention", value: 18 },
  { label: "Cross-border trade in services", value: 18 },
];

const growingRoles: BarDatum[] = [
  { label: "Security management specialists", value: 44 },
  { label: "Process automation specialists", value: 43 },
  { label: "AI and machine learning specialists", value: 38 },
  { label: "IoT specialists", value: 35 },
  { label: "Data warehousing specialists", value: 35 },
  { label: "Information security analysts", value: 34 },
  { label: "Mathematicians, actuaries and statisticians", value: 33 },
  { label: "Nurses", value: 33 },
];
const growingRolesExtra: BarDatum[] = [
  { label: "Full stack engineers", value: 32 },
  { label: "Big data specialists", value: 31 },
  { label: "Broadcasting technicians", value: 29 },
  { label: "Autonomous and electric vehicle specialists", value: 28, approx: true },
  { label: "Solar energy installation and systems engineers", value: 27, approx: true },
  { label: "Data analysts and scientists", value: 25 },
  { label: "Environmental engineers", value: 24, approx: true },
];

const decliningRoles: BarDatum[] = [
  { label: "Postal service clerks", value: 30 },
  { label: "Data entry clerks", value: 26 },
  { label: "Material-recording and stock-keeping clerks", value: 25 },
  { label: "Web developers", value: 22 },
  { label: "Software testers", value: 16 },
  { label: "Cashiers and ticket clerks", value: 16 },
  { label: "Telemarketers", value: 14 },
];

const coreSkills2027: BarDatum[] = [
  { label: "AI literacy", value: 53 },
  { label: "AI and automation / data application", value: 52 },
  { label: "Agility, flexibility and resilience", value: 46 },
  { label: "Analytical and systems thinking", value: 45 },
  { label: "Creative thinking", value: 42 },
  { label: "Leadership and social influence", value: 39 },
  { label: "Curiosity and lifelong learning", value: 39 },
  { label: "Collaboration", value: 39 },
];
const coreSkills2027Extra: BarDatum[] = [
  { label: "Technological literacy (excluding AI)", value: 33 },
  { label: "Customer service orientation", value: 31 },
  { label: "Motivation and self-awareness", value: 30 },
  { label: "Active listening and empathy", value: 30 },
  { label: "Talent management", value: 29 },
  { label: "Business ethics and governance", value: 29 },
  { label: "Verbal and written communication", value: 28 },
  { label: "Cybersecurity and networks", value: 27 },
];

const skillDisruption: BarDatum[] = [
  { label: "2016 survey (2015–2020)", value: 35 },
  { label: "2018 survey (2018–2023)", value: 42 },
  { label: "2020 survey (2020–2025, Covid-19)", value: 57 },
  { label: "2023 survey (2023–2028)", value: 44 },
  { label: "2025 survey (2025–2030)", value: 39 },
  { label: "2027 survey (2027–2032)", value: 40 },
];

export default function FutureOfJobsReportArticle() {
  return (
    <>
      <Nav />
      <main>
        {/* Header */}
        <section className="bg-[linear-gradient(135deg,#1C1C2A_0%,#4A3D7A_40%,#9B6BFF_100%)] pt-[9.6rem] pb-16 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <a
              href="/blog"
              className="text-sm font-semibold text-[#FDFAF0]/60 hover:text-[#FDFAF0]/90 transition-colors duration-200"
            >
              ← Back to Blog
            </a>
            <p className="text-sm font-semibold text-[#FFD84D] mt-6 mb-3">
              HR Trends
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FDFAF0] leading-tight">
              What the Future of Jobs Report 2027 Means for HR
            </h1>
            <p className="text-[#FDFAF0]/60 text-sm font-medium mt-5">
              Based on the World Economic Forum&apos;s Future of Jobs Report 2027
            </p>
          </div>
        </section>

        {/* Body */}
        <section className="bg-[#FAF9F7] py-20 px-6">
          <article className="max-w-3xl mx-auto text-[#1C1C2A]">
            <p className="text-lg leading-relaxed mb-8">
              Every few years, the World Economic Forum surveys the
              world&apos;s largest employers about where work is heading. The
              2027 edition of its Future of Jobs Report draws on more than
              1,500 employers across 28 industries and 55 economies,
              together representing over 24 million workers and roughly 20%
              of global stock market capitalization. It is one of the few
              surveys that asks employers directly what they expect to
              happen to jobs and skills over the next five years — and it is
              full of numbers HR teams can&apos;t ignore. We pulled out the
              stats, charts and findings that matter most for anyone building
              hiring, skills and workforce strategy right now.
            </p>

            {/* Headline stat strip */}
            <div className="grid grid-cols-2 gap-4 mb-12">
              <StatTile value="89M" label="net new jobs expected globally by 2032" />
              <StatTile value="40%" label="of core skills expected to change within 5 years" />
              <StatTile value="64/100" label="workers will need training by 2032" />
              <StatTile value="23%" label="of employers still use a degree as a hiring filter" />
            </div>

            <h2 className="text-2xl font-bold mb-4 mt-12">
              The global backdrop: a tight, uneven labour market
            </h2>
            <p className="text-base leading-relaxed mb-6 text-[#1C1C2A]/80">
              Before getting to what employers plan to do, the report sets the
              scene with labour-market context from the ILO. Global
              unemployment is projected at 4.8% in 2027 — its lowest level in
              three decades — yet overall employment is growing only about 1%
              a year, among the slowest paces outside an economic crisis in
              that same period. More than half the world&apos;s workers are
              in informal employment, and over 400 million people who want
              paid work can&apos;t access it. Among young people, the share
              not in employment, education or training (the NEET rate) is
              projected at 20.2% globally for 2027, and is especially high
              among young women and in lower-income economies. Across
              advanced economies, the report describes an emerging
              &ldquo;low-hire, low-fire&rdquo; labour market that compresses
              opportunities and wage growth for new entrants.
            </p>

            <h2 className="text-2xl font-bold mb-4 mt-12">
              What&apos;s reshaping work by 2032
            </h2>
            <p className="text-base leading-relaxed mb-2 text-[#1C1C2A]/80">
              Employers were asked which trends they expect to have the
              greatest impact on their business by 2032. AI — generative and
              agentic — tops the list by a wide margin, well ahead of digital
              infrastructure, cybersecurity and geopolitical tensions.
            </p>

            <BarChart
              title="Share of employers citing each trend as likely to drive business transformation by 2032"
              data={macrotrends}
              tableExtra={macrotrendsExtra}
            />

            <p className="text-base leading-relaxed mb-6 text-[#1C1C2A]/80">
              AI&apos;s reach is uneven, though. 89% of employers identify at
              least one technology-related trend as likely to affect their
              organization by 2032, but more than 70% of employers in
              telecommunications, insurance and asset management, and IT
              services cite AI specifically — versus under 40% in care,
              personal and social services. The regional gap is just as wide:
              78% of North American employers expect AI to be a growth driver,
              against a 60% global average and only 45% in the Middle East
              and North Africa. Behind the sentiment is real capital: global
              private investment in AI more than doubled between 2024 and
              2025, and the global operational stock of industrial robots
              rose 9% to roughly 5 million units in factories in 2025, with
              China alone accounting for 59% of global robot deployments.
              Among employers who do expect AI to affect their business, 93%
              believe the impact will be net positive.
            </p>

            <h2 className="text-2xl font-bold mb-4 mt-12">
              Growth hides a lot of churn
            </h2>
            <p className="text-base leading-relaxed mb-6 text-[#1C1C2A]/80">
              By 2032, employers expect to create around 217 million new jobs
              (15% of today&apos;s covered employment) and see 128 million
              disappear (9%) — a net gain of 89 million jobs, or about 6% of
              today&apos;s workforce covered by the survey (roughly 1.48
              billion workers, about 48% of global employment per the ILO).
              Don&apos;t let the net number fool you: it&apos;s the churn
              underneath that HR teams will actually feel.
            </p>

            <MiniTable
              title="Where that churn and net growth actually come from"
              columns={["Driving trend family", "Jobs created", "Jobs displaced", "Net change"]}
              rows={[
                ["Technological transformation", "75M", "52M", "+23M"],
                ["Demographic change and labour supply", "33M", "11M", "+22M"],
                ["Geopolitics and geoeconomics", "21M", "5M", "+16M"],
                ["Climate and energy", "11M", "~1M", "+10M"],
                ["Macroeconomic and market context", "10M", "11M", "−1M"],
              ]}
            />

            <p className="text-base leading-relaxed mb-6 text-[#1C1C2A]/80">
              Technological transformation drives the largest gross churn of
              any trend family — 127 million jobs created or displaced
              combined — and it&apos;s also the single biggest contributor to
              net job growth. Macroeconomic and market context is the only
              trend family with a negative net effect on jobs.
            </p>

            <h2 className="text-2xl font-bold mb-4 mt-12">
              Where the jobs are actually going
            </h2>
            <p className="text-base leading-relaxed mb-6 text-[#1C1C2A]/80">
              In percentage terms, the fastest-growing roles are concentrated
              in security, automation, AI/ML and data:
            </p>

            <BarChart
              title="Fastest-growing roles, projected net growth 2027–2032"
              data={growingRoles}
              tableExtra={growingRolesExtra}
            />

            <p className="text-base leading-relaxed mb-6 text-[#1C1C2A]/80">
              On the other side, the fastest-declining roles by percentage are
              concentrated in clerical and data-entry work — alongside a
              couple of surprises:
            </p>

            <BarChart
              title="Fastest-declining roles, projected net decline 2027–2032"
              data={decliningRoles}
            />

            <p className="text-base leading-relaxed mb-6 text-[#1C1C2A]/80">
              The report also notes administrative assistants,
              accounting/bookkeeping/payroll clerks, bank tellers, legal
              secretaries, customer service workers, handicraft workers,
              door-to-door sales workers and executive assistants among the
              fastest-declining roles, without giving an exact percentage for
              each in the text.
            </p>
            <p className="text-base leading-relaxed mb-6 text-[#1C1C2A]/80">
              Percentages don&apos;t tell the whole story, though — in sheer
              absolute numbers, the picture looks quite different. The
              largest job gains are in agricultural work (+12M), construction
              trades (+10M), nursing (+8M), gardening and horticultural work
              (+8M) and food and beverage service (+7M) — a reminder that
              &ldquo;future of work&rdquo; isn&apos;t only about tech talent;
              the physical and care economy dominates in volume. On the loss
              side, cashiers (−11M), material-recording and stock-keeping
              clerks, and administrative assistants (roughly −5M each)
              together account for about two-thirds of the 31 million jobs
              lost among the top 15 declining roles — against 81 million
              gained among the top 15 growing roles.
            </p>
            <p className="text-base leading-relaxed mb-6 text-[#1C1C2A]/80">
              AI is estimated to contribute an estimated 20–30% of the overall
              growth for the top four fastest-growing roles, and generative
              or agentic AI is cited as the single largest attributed driver
              of decline for 10 of the 15 fastest-declining roles. The
              headline isn&apos;t &ldquo;AI takes jobs&rdquo; — it&apos;s
              that AI is doing a lot of the reshuffling on both sides at
              once, netting only +0.4 million jobs overall despite the
              churn. Meanwhile, 94% of employers expect AI to increase
              productivity across most roles, AI deployment of some form is
              anticipated across 79% of job roles by 2032, and the leading
              strategy to realize those productivity gains is building
              workforce skills to apply AI effectively (cited by 44% of
              employers) — ahead of integrating AI into enterprise systems or
              redesigning how work is organized (26%).
            </p>

            <h2 className="text-2xl font-bold mb-4 mt-12">
              Skills are turning over faster than ever
            </h2>
            <p className="text-base leading-relaxed mb-6 text-[#1C1C2A]/80">
              40% of the core skills workers use today are expected to change
              within five years — in line with recent years, though well
              below the 57% spike recorded during the Covid-19-era 2020
              survey:
            </p>

            <BarChart
              title="Share of core skills expected to change, by survey year"
              data={skillDisruption}
            />

            <p className="text-base leading-relaxed mb-6 text-[#1C1C2A]/80">
              AI literacy and AI/automation/data application top the list of
              priority skills for 2027 — but seven of the top ten skills
              employers want are distinctly human: agility, analytical
              thinking, creative thinking, leadership, curiosity and
              collaboration all rank above most technical skills:
            </p>

            <BarChart
              title="Core skills employers say they need in 2027"
              data={coreSkills2027}
              tableExtra={coreSkills2027Extra}
            />

            <p className="text-base leading-relaxed mb-6 text-[#1C1C2A]/80">
              AI-related skills aren&apos;t just the most in-demand — they&apos;re
              also the hardest to hire for. AI/automation/data application
              and AI literacy are each cited by 33% of employers as hard to
              hire for, ahead of creative thinking (23%), cybersecurity and
              networks (22%), and leadership (21%). How fast skills can
              actually be taught varies enormously: the report&apos;s
              learning-hour estimates suggest AI literacy can reach a
              beginner level in roughly 7 hours and an advanced level in
              about 20 — while a deeper skill like AI/automation and data
              application takes an estimated 136 hours just to reach
              beginner proficiency. On Coursera specifically, AI literacy&apos;s
              share of learning hours rose from under 0.3% to 2.6% among
              consumers and 5.0% among enterprise learners by Q4 2025, while
              programming&apos;s share of enterprise learning hours fell from
              around 25% at its 2020 peak to about 12% in 2025.
            </p>
            <p className="text-base leading-relaxed mb-6 text-[#1C1C2A]/80">
              Skill disruption also isn&apos;t evenly spread. By economy,
              it&apos;s highest in Kenya (55%) and Zimbabwe (53%), and lowest
              in Greece (28%) and Qatar (29%). By industry, media,
              entertainment and sports (48%) and automotive (46%) see the
              most disruption, while institutional and private investors and
              water/waste management (34% each) see the least. Telecoms
              stands out for AI-specific skill demand: 74% of
              telecommunications employers cite AI/automation/data
              application as a core skill (versus 52% globally) and 68% cite
              AI literacy (versus 53% globally).
            </p>

            <h2 className="text-2xl font-bold mb-4 mt-12">
              The training gap is widening
            </h2>
            <p className="text-base leading-relaxed mb-6 text-[#1C1C2A]/80">
              Of every 100 workers, employers expect 64 will need some form of
              training by 2032, up from 59 in 2025 — 31 upskilled in their
              current role, 19 reskilled into a new one, and 14 likely to get
              no relevant training at all. And only 14% of employers expect
              training investments to pay off within three months. If
              you&apos;re making the case for a longer learning-and-development
              runway, this is your data point.
            </p>

            <h2 className="text-2xl font-bold mb-4 mt-12">
              Internal mobility is becoming the strategy
            </h2>
            <p className="text-base leading-relaxed mb-6 text-[#1C1C2A]/80">
              59% of employers plan to redesign jobs around new tasks, and
              50% plan to actively move people from declining roles into
              growing ones. Only 12% think traditional talent pipelines will
              be enough over the next five years — which is why 49% are
              betting more on early-career talent and 35% on non-traditional
              education paths. A university degree as a hiring filter has
              fallen to just 23% of employers, roughly half of where it stood
              in 2023, while apprenticeships are making a comeback.
            </p>

            <h2 className="text-2xl font-bold mb-4 mt-12">The AI blind spot</h2>
            <p className="text-base leading-relaxed mb-6 text-[#1C1C2A]/80">
              Employers are getting better at managing some AI risks — 47%
              actively mitigate misuse, and 43% guard against unreliable
              outputs. But 53% say they&apos;re already seeing employees&apos;
              core skills erode because of AI use, and only 29% are doing
              anything about it. That gap is worth putting on every HR
              team&apos;s radar.
            </p>

            <p className="text-base leading-relaxed mt-12 mb-10 text-[#1C1C2A]/80">
              None of this is abstract — it&apos;s what the world&apos;s
              largest employers say they&apos;re planning for over the next
              five years. If you want to talk through what it means for your
              team, that&apos;s exactly what our community is for.
            </p>

            <div className="flex flex-col items-center text-center bg-[#9B6BFF] rounded-2xl px-8 py-12">
              <h3 className="text-2xl font-bold text-[#FDFAF0] mb-3">
                Talk it through with other HR pros
              </h3>
              <p className="text-[#FDFAF0]/80 leading-relaxed mb-6 max-w-md">
                Join a global community of HR professionals who learn from
                each other, share real experiences and grow together.
              </p>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLScdIckj9-RwOMc7Wqe7Q6TSQgZYGhYVtg6V3TNm5HD5cBULQg/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#FAF9F7] text-[#1C1C2A] text-sm font-bold px-8 py-4 rounded-full hover:bg-[#FDFAF0] transition-colors duration-200"
              >
                Join the community
              </a>
            </div>

            <p className="text-sm text-[#1C1C2A]/40 mt-10">
              Source: World Economic Forum, Future of Jobs Report 2027 (survey
              of 1,500+ employers across 28 industries and 55 economies,
              fielded May–September 2026).
            </p>
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}
