import Link from "next/link";
import { Logo } from "./Logo";

const companyLinks = [
  { href: "/products", label: "Products" },
  { href: "/products/merchant-platform", label: "Merchant Platform" },
  { href: "/products/khanak", label: "Khanak" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/#modernisation", label: "Modernisation" },
  { href: "/#approach", label: "Approach" },
  { href: "/#company", label: "Company" },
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
                  href="https://www.linkedin.com/company/tenorq/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#2f5d8c]"
                >
                  LinkedIn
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

        <div className="footer-muted flex flex-col items-center justify-between border-t border-white/5 pt-8 text-xs font-medium md:flex-row">
          <span>© {currentYear} Tenorq Solutions Pvt Ltd. All rights reserved.</span>
          <div className="mt-4 flex gap-8 md:mt-0">
            <Link
              href="/privacy"
              className="transition-colors hover:text-[#2f5d8c]"
            >
              Privacy (draft)
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-[#2f5d8c]"
            >
              Terms (draft)
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
