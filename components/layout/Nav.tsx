"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import type { GlobalSettings } from "@/types";
import styles from "@/styles/components/Nav.module.css";
import { ButtonLink } from "@/components/ui/Button";
import { MegaMenu } from "./MegaMenu";
import { MobileNav } from "./MobileNav";

interface NavProps {
  settings: GlobalSettings;
}

export function Nav({ settings }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<"services" | "industries" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const openTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navCta = useMemo(
    () => ({ label: settings.navCtaText || "Book a Strategy Call", href: settings.navCtaUrl || "/contact" }),
    [settings.navCtaText, settings.navCtaUrl],
  );

  const openMenu = (menu: "services" | "industries") => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    openTimeout.current = setTimeout(() => setActiveMenu(menu), 300);
  };

  const closeMenu = () => {
    if (openTimeout.current) clearTimeout(openTimeout.current);
    closeTimeout.current = setTimeout(() => setActiveMenu(null), 150);
  };

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      {settings.announcementBar?.active ? (
        <div className="border-b border-[var(--border)] bg-[var(--bg-surface)] py-2 text-center text-xs text-[var(--text-secondary)]">
          <Link href={settings.announcementBar.url || "/contact"}>{settings.announcementBar.text}</Link>
        </div>
      ) : null}

      <div className={`container ${styles.shell}`}>
        <Link href="/" className="text-lg font-semibold">
          SpotoTechLabs
        </Link>

        <nav aria-label="Main navigation" className={styles.links}>
          <div onMouseEnter={() => openMenu("services")} onMouseLeave={closeMenu}>
            <Link href="/services">Services</Link>
          </div>
          <div onMouseEnter={() => openMenu("industries")} onMouseLeave={closeMenu}>
            <Link href="/industries">Industries</Link>
          </div>
          <Link href="/work">Work</Link>
          <Link href="/insights">Insights</Link>
          <Link href="/about">About</Link>
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href={navCta.href} magnetic>
            {navCta.label}
          </ButtonLink>
        </div>

        <button
          className="inline-flex lg:hidden"
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen(true)}
        >
          <Menu />
        </button>
      </div>

      <div onMouseEnter={() => activeMenu && openMenu(activeMenu)} onMouseLeave={closeMenu}>
        {activeMenu ? <MegaMenu type={activeMenu} onClose={() => setActiveMenu(null)} /> : null}
      </div>

      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
