import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="footer-mark">First Page Legal</p>
        <nav aria-label="Footer">
          <Link href="/">Home</Link>
          <Link href="/frequently-asked-questions">FAQ</Link>
        </nav>
        <p className="copyright">© {new Date().getFullYear()} First Page Legal</p>
      </div>
    </footer>
  );
}
