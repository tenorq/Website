import type { Metadata } from "next";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/NavBar";
import { office, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Tenorq | Pune fintech for co-operative banks",
  description:
    "Contact Tenorq Solutions Pvt Ltd in Pune. Email satvik@tenorq.com about the white-label UPI merchant platform for co-operative banks in India.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0b0b0b]">
      <Navbar />
      <section className="px-6 pb-8 pt-36 md:px-10 md:pt-48">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-400">
            Contact
          </p>
          <h1 className="mt-6 max-w-4xl text-[clamp(2.25rem,7vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.045em] text-white">
            Talk to Tenorq.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-400">
            For the white-label UPI merchant platform, Khanak, or a
            co-operative bank project, email Satvik Sachan.
          </p>
          <a
            href="mailto:satvik@tenorq.com"
            className="mt-8 inline-flex text-2xl font-semibold tracking-tight text-white underline decoration-[#2f5d8c] decoration-2 underline-offset-8"
          >
            satvik@tenorq.com
          </a>
          <div className="mt-10 border-t border-white/10 pt-5">
            <h2 className="text-sm font-semibold text-white">{office.label}</h2>
            <address className="mt-3 max-w-md text-sm leading-6 text-gray-400 not-italic">
              {office.text}
            </address>
          </div>
          <a
            href="#cta"
            className="mt-8 inline-flex text-sm font-semibold text-blue-400"
          >
            Or send a note through the form <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
      <CTA />
      <Footer />
    </main>
  );
}
