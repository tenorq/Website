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
          Tenorq Solutions Pvt Ltd is a Pune fintech. We build a white-label
          UPI merchant platform for co-operative banks in India, and Khanak, a
          voice-first billing app for everyday merchants.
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

        <div className="mt-16 grid gap-12 border-t border-white/10 pt-12 md:grid-cols-2">
          <article>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-400">
              Product 01
            </p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">
              UPI merchant platform
            </h3>
            <p className="mt-4 leading-7 text-gray-400">
              White-label software for co-operative banks to onboard, manage
              and serve UPI merchants. Bank teams and merchants each get a
              dedicated experience.
            </p>
            <Link
              href="/products/merchant-platform"
              className="mt-6 inline-flex text-sm font-semibold text-blue-400"
            >
              Explore the platform <span aria-hidden="true">→</span>
            </Link>
          </article>
          <article>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-400">
              Coming soon
            </p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">
              Khanak
            </h3>
            <p className="mt-4 leading-7 text-gray-400">
              A voice-first billing app for small retailers. Speak an order,
              review the items and prepare a bill. It is not available to
              download yet, and it does not replace the merchant platform.
            </p>
            <Link
              href="/products/khanak"
              className="mt-6 inline-flex text-sm font-semibold text-blue-400"
            >
              Explore Khanak <span aria-hidden="true">→</span>
            </Link>
          </article>
        </div>

        <p className="mt-16 text-lg leading-8 text-gray-400">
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
