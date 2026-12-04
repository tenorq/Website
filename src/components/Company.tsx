import Link from "next/link";
import { office } from "@/lib/site";

const facts = [
  ["Founder", "Satvik Sachan"],
  ["Legal name", "Tenorq Solutions Pvt Ltd"],
  ["CIN", "U62020PN2026PTC263159"],
];

export function Company() {
  return (
    <section
      id="company"
      className="scroll-mt-32 border-y border-white/10 bg-[#121212] px-6 py-24 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-400">
          Company
        </p>
        <h2 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-5xl">
          Tenorq Solutions Pvt Ltd
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
          Tenorq Solutions Pvt Ltd is a Pune fintech. We build software for
          financial institutions and businesses, including a white-label UPI
          merchant platform and Khanak, a voice-first billing app for everyday
          merchants.
        </p>

        <dl className="mt-14 grid gap-8 sm:grid-cols-3">
          {facts.map(([term, detail]) => (
            <div key={term} className="border-t border-white/10 pt-5">
              <dt className="text-sm text-gray-400">{term}</dt>
              <dd
                className={`mt-2 text-lg font-semibold text-white ${term === "CIN" ? "font-mono text-base tracking-tight" : ""}`}
              >
                {detail}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 border-t border-white/10 pt-8">
          <h3 className="text-sm font-semibold text-white">{office.label}</h3>
          <address className="mt-3 max-w-md text-sm leading-6 text-gray-400 not-italic">
            {office.text}
          </address>
        </div>

        <p className="mt-12 text-lg leading-8 text-gray-400">
          The product catalogue is in{" "}
          <Link href="/#solutions" className="font-semibold text-blue-400">
            Solutions
          </Link>
          .
        </p>
        <p className="mt-6 text-lg leading-8 text-gray-400">
          Tenorq was founded by Satvik Sachan.{" "}
          <Link href="/#contact" className="font-semibold text-blue-400">
            Contact the company
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
