import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <nav aria-label="Footer">
        <Link href="/">Home</Link>
        <Link href="/frequently-asked-questions">FAQ</Link>
      </nav>
      <p>© {new Date().getFullYear()} First Page Legal</p>
    </footer>
  );
}
