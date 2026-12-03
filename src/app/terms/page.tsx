import type { Metadata } from "next";
import { DraftNotice } from "@/components/DraftNotice";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/NavBar";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Draft: Terms of use | Tenorq Solutions Pvt Ltd",
  description:
    "Draft terms of use for the Tenorq website. Not in effect. Written for review by Tenorq Solutions Pvt Ltd before they are published.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#0b0b0b]">
      <Navbar />
      <article className="px-6 pb-20 pt-36 md:px-10 md:pb-28 md:pt-48">
        <div className="mx-auto max-w-3xl">
          <DraftNotice document="terms of use" />
          <p className="mt-10 text-sm font-semibold uppercase tracking-[0.16em] text-blue-400">
            Draft · Not in effect · 3 December 2026
          </p>
          <h1 className="mt-5 text-[clamp(2.25rem,6vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-white">
            Terms of use
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-400">
            These draft terms are for visitors to www.tenorq.com, operated by
            Tenorq Solutions Pvt Ltd. They have not been adopted, they are not
            in effect, and they need legal review before publication.
          </p>

          <div className="mt-12 space-y-10">
            <section>
              <h2 className="text-xl font-semibold text-white">The company</h2>
              <p className="mt-3 leading-7 text-gray-400">
                Tenorq Solutions Pvt Ltd (CIN U62020PN2026PTC263159) is a
                company incorporated in India on 30 November 2026, based in
                Pune. Questions about this draft:{" "}
                <a
                  href="mailto:satvik@tenorq.com"
                  className="font-semibold text-white"
                >
                  satvik@tenorq.com
                </a>
                . A postal address is not included in this draft.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">
                The website and the products
              </h2>
              <p className="mt-3 leading-7 text-gray-400">
                The site describes Tenorq and its products. Reading it does not
                create a contract. The white-label UPI merchant platform is
                discussed with co-operative banks separately. Khanak, the
                voice-first billing app, is not available to download yet.
                Joining a waitlist or sending the contact form is a request
                for a reply, not an order.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">
                Using the site
              </h2>
              <p className="mt-3 leading-7 text-gray-400">
                Use the site lawfully. Do not interfere with it, attempt to
                break its forms, or send content you do not have the right to
                send. We may refuse or ignore a message that looks automated or
                abusive.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">
                Intellectual property
              </h2>
              <p className="mt-3 leading-7 text-gray-400">
                The site content, the Tenorq name and logo, and the Khanak name
                belong to Tenorq Solutions Pvt Ltd or its licensors. You may
                not copy them for your own product or marketing without written
                permission. You keep what you type into a form, and you give us
                permission to use it to respond.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">
                No professional advice
              </h2>
              <p className="mt-3 leading-7 text-gray-400">
                Nothing on this website is banking, legal, tax or investment
                advice. Product descriptions are general and may change.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">Liability</h2>
              <p className="mt-3 leading-7 text-gray-400">
                The site is provided as an informational page. To the extent
                Indian law allows, Tenorq Solutions Pvt Ltd is not liable for
                loss arising only from use of this website. This sentence is a
                placeholder for counsel to rewrite before publication.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">
                Governing law
              </h2>
              <p className="mt-3 leading-7 text-gray-400">
                This draft is intended to be governed by the laws of India. The
                courts that would hear a dispute are still to be confirmed.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">Changes</h2>
              <p className="mt-3 leading-7 text-gray-400">
                A published version will replace this draft. Until that page
                says the terms are in effect, do not treat this text as the
                company’s terms.
              </p>
            </section>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  );
}
