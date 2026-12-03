import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/NavBar";
import { office, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About Tenorq | Pune fintech for co-operative banks",
  description:
    "Tenorq Solutions Pvt Ltd is a Pune fintech founded by Satvik Sachan. We build a white-label UPI merchant platform for co-operative banks in India.",
  path: "/about",
});

const facts = [
  ["Founder", "Satvik Sachan"],
  ["Legal name", "Tenorq Solutions Pvt Ltd"],
  ["CIN", "U62020PN2026PTC263159"],
  ["Incorporated", "30 November 2026"],
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0b0b0b]">
      <Navbar />
      <section className="px-6 pb-20 pt-36 md:px-10 md:pb-28 md:pt-48">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-400">
            Company
          </p>
          <h1 className="mt-6 max-w-4xl text-[clamp(2.25rem,7vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.045em] text-white">
            About Tenorq
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-400">
            Tenorq Solutions Pvt Ltd is a Pune fintech. We build a white-label
            UPI merchant platform for co-operative banks in India, and Khanak,
            a voice-first billing app for everyday merchants.
          </p>

          <dl className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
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

          <div className="mt-16 border-t border-white/10 pt-12">
            <h2 className="text-sm font-semibold text-white">{office.label}</h2>
            <address className="mt-3 max-w-md text-sm leading-6 text-gray-400 not-italic">
              {office.text}
            </address>
          </div>

          <div className="mt-20 grid gap-12 border-t border-white/10 pt-12 md:grid-cols-2">
            <article>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-400">
                Product 01
              </p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white">
                UPI merchant platform
              </h2>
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
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white">
                Khanak
              </h2>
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
            Tenorq was founded by Satvik Sachan and incorporated on 30 November
            2026.{" "}
            <Link href="/contact" className="font-semibold text-blue-400">
              Contact the company
            </Link>
            .
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
