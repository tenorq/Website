import type { Metadata } from "next";
import { DraftNotice } from "@/components/DraftNotice";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/NavBar";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Draft: Privacy policy | Tenorq Solutions Pvt Ltd",
  description:
    "Draft privacy policy for the Tenorq website. Not in effect. Written for review by Tenorq Solutions Pvt Ltd before it is published.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#0b0b0b]">
      <Navbar />
      <article className="px-6 pb-20 pt-36 md:px-10 md:pb-28 md:pt-48">
        <div className="mx-auto max-w-3xl">
          <DraftNotice document="privacy policy" />
          <p className="mt-10 text-sm font-semibold uppercase tracking-[0.16em] text-blue-400">
            Draft · Not in effect · 3 December 2026
          </p>
          <h1 className="mt-5 text-[clamp(2.25rem,6vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-white">
            Privacy policy
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-400">
            This draft describes how Tenorq Solutions Pvt Ltd (“Tenorq”, “we”)
            handles personal information collected through www.tenorq.com. It
            has not been adopted. It is written with India’s Digital Personal
            Data Protection Act, 2023 in mind and still needs legal review.
          </p>

          <div className="mt-12 space-y-10">
            <section>
              <h2 className="text-xl font-semibold text-white">Who we are</h2>
              <p className="mt-3 leading-7 text-gray-400">
                Tenorq Solutions Pvt Ltd is a company incorporated in India
                (CIN U62020PN2026PTC263159), based in Pune. For privacy
                questions about this draft, email{" "}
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
                Information you give us
              </h2>
              <p className="mt-3 leading-7 text-gray-400">
                The contact form asks for your name, work email and message.
                The Khanak early-access form asks for an email address. We use
                what you send to reply, to consider a merchant-platform
                conversation, or to tell you when Khanak is available. Messages
                are delivered through Resend, an email provider, to the company
                inbox.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">
                Technical data
              </h2>
              <p className="mt-3 leading-7 text-gray-400">
                Our hosting provider may process ordinary technical logs, such
                as IP address, browser type and the page requested, to operate
                and secure the site. The contact route also keeps a short-lived
                count of submissions per IP address in server memory so the
                form cannot be sent repeatedly. That count is not written to a
                database. As of this draft, the website code does not include a
                third-party analytics or advertising tag.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">
                Theme preference
              </h2>
              <p className="mt-3 leading-7 text-gray-400">
                If you switch between light and dark, the site stores that
                choice in your browser’s local storage under the key
                tenorq-theme. It is not a cookie, and we do not use it to
                identify you.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">
                How long we keep it
              </h2>
              <p className="mt-3 leading-7 text-gray-400">
                Enquiry emails are kept long enough to respond and for ordinary
                business records. A specific retention period is to be
                confirmed before this policy is published.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">
                Sharing and your choices
              </h2>
              <p className="mt-3 leading-7 text-gray-400">
                We do not sell personal information. We share it with the
                providers above only so they can host the site or deliver
                email. To ask for a copy, a correction or deletion of
                information you sent us, email satvik@tenorq.com. This website
                is not directed at children.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-white">Changes</h2>
              <p className="mt-3 leading-7 text-gray-400">
                When a final policy is published, it will replace this draft
                and the page will say so. Until then, treat this text as
                unpublished.
              </p>
            </section>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  );
}
