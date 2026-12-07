import Link from "next/link";
import { copyrightLine, site } from "@/lib/brand-content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="footer-mark">{site.name}</p>
        <nav aria-label={site.footerLabel}>
          {site.nav.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="copyright">{copyrightLine(new Date().getFullYear())}</p>
      </div>
    </footer>
  );
}
