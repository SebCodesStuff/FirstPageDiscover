"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import logo from "../assets/firstpagediscover.png";

const links = [
  { href: "/", label: "Home" },
  { href: "/frequently-asked-questions", label: "FAQ" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const planHref = pathname === "/" ? "#plan" : "/#plan";

  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-brand">
          <Link href="/" className="logo" onClick={() => setOpen(false)}>
            <Image className="logo-image" src={logo} alt="First Page Legal" width={216} height={70} />
          </Link>
          <nav className={open ? "is-open" : undefined}>
            {links.map((link) => {
              const current = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span>{link.label}</span>
                </Link>
              );
            })}
            <Link className="nav-cta nav-cta-in-menu" href={planHref} onClick={() => setOpen(false)}>
              Get Your Free Marketing Plan
            </Link>
          </nav>
        </div>
        <Link className="nav-cta" href={planHref}>
          Get Your Free Marketing Plan
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
