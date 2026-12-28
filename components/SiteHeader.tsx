"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import logo from "../assets/firstpagediscover.png";
import logoLegal from "../assets/logo-legal.png";
import { site, useLegal } from "@/lib/brand-content";
import { Icon } from "./Icon";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const planHref = pathname === "/" ? "#plan" : "/#plan";

  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-brand">
          <Link href="/" className="logo" onClick={() => setOpen(false)}>
            <Image
              className="logo-image"
              src={useLegal ? logoLegal : logo}
              alt={site.name}
              width={216}
              height={70}
            />
          </Link>
          <nav className={open ? "is-open" : undefined}>
            {site.nav.map((link) => {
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
              {site.cta}
            </Link>
          </nav>
        </div>
        <Link className="nav-cta" href={planHref}>
          {site.cta}
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-label={open ? site.menuClose : site.menuOpen}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
    </header>
  );
}
