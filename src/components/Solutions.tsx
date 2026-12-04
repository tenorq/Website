import Link from "next/link";
import { solutions } from "@/lib/solutions";

export function Solutions() {
  return (
    <section
      id="solutions"
      className="scroll-mt-32 border-y border-white/10 bg-[#121212] px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-400">
            Solutions
          </p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-5xl">
            A catalogue for the work banks run.
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-400">
            Tenorq solutions for onboarding, channels, payments, operations and
            customer engagement.
          </p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {solutions.map((category) => (
            <article
              key={category.title}
              className="rounded-2xl border border-white/10 bg-[#0b0b0b] p-6"
            >
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-blue-400">
                {category.title}
              </h3>
              <ul className="mt-5 space-y-5">
                {category.items.map((item) => (
                  <li key={item.name}>
                    <p className="font-semibold text-white">
                      {item.href ? (
                        <Link
                          href={item.href}
                          className="inline-flex flex-wrap items-center gap-x-2 underline decoration-[#2f5d8c] decoration-2 underline-offset-4 transition-colors hover:text-blue-400"
                        >
                          {item.name}
                          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-400">
                            View product <span aria-hidden="true">→</span>
                          </span>
                        </Link>
                      ) : (
                        item.name
                      )}
                      {item.comingSoon ? (
                        <span className="ml-2 inline-flex align-middle rounded-full border border-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-blue-400">
                          Coming soon
                        </span>
                      ) : null}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-gray-400">
                      {item.brief}
                    </p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
