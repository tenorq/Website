import Link from "next/link";
import { linkedProducts } from "@/lib/solutions";
import { linkedInUrl } from "@/lib/site";
import { Logo } from "./Logo";

const companyLinks = [
  { href: "/#solutions", label: "Solutions" },
  ...linkedProducts().map((item) => ({
    href: item.href ?? "/#solutions",
    label: item.name,
  })),
  { href: "/#company", label: "Company" },
  { href: "/#contact", label: "Contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-16 px-6 bg-black/40 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Logo />
            <p className="footer-muted mt-6 max-w-sm leading-relaxed">
              Tenorq builds modern technology for financial institutions and
              businesses, making complex systems simpler to use.
            </p>
          </div>

          <div>
            <p className="text-white font-semibold mb-6">Company</p>
            <ul className="footer-muted space-y-4 text-sm">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#2f5d8c]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-white font-semibold mb-6">Connect</p>
            <ul className="footer-muted space-y-4 text-sm">
              <li>hello@tenorq.com</li>
              <li>
                <a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#2f5d8c]"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/tenorqhq"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Tenorq on X"
                  className="transition-colors hover:text-[#2f5d8c]"
                >
                  X
                </a>
              </li>
              {/*
              <li>
                <a href="#" className="hover:text-[#2f5d8c] transition-colors">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#2f5d8c] transition-colors">
                  GitHub
                </a>
              </li> */}
            </ul>
          </div>
        </div>

        <div className="footer-muted border-t border-white/5 pt-8 text-xs font-medium">
          <span>© {currentYear} Tenorq Solutions Pvt Ltd. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
