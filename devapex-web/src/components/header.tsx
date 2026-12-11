"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import type { Service } from "@/lib/content";
import { nav, site } from "@/lib/site";
import { Container } from "./ui";
import { Logo } from "./logo";
import { ScrollProgress } from "./motion/scroll-progress";
import { ServiceIcon } from "./service-icon";

// Only the fields the menu needs, passed from the server layout so the full
// site content never ships in client JavaScript.
export type ServiceLink = Pick<Service, "slug" | "name" | "short" | "icon">;

export function Header({ serviceLinks }: { serviceLinks: ServiceLink[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus after navigating.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenu(false);
    setOpen(false);
  }

  // Close the services menu on Escape or a click outside it.
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        menuRef.current?.querySelector<HTMLButtonElement>("button[aria-controls='services-menu']")?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [menu]);

  const openMenu = () => {
    clearTimeout(closeTimer.current);
    setMenu(true);
  };
  const closeMenuSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenu(false), 140);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const linkClass = (href: string) =>
    `group relative py-1 text-sm font-medium transition-colors hover:text-brand ${isActive(href) ? "text-brand" : "text-ink-soft"}`;
  const underline = (href: string) => (
    <span
      aria-hidden
      className={`absolute -bottom-0.5 left-0 h-0.5 w-full origin-left rounded-full bg-gradient-to-r from-brand to-accent transition-transform duration-300 ease-out ${
        isActive(href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
      }`}
    />
  );

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled || menu ? "border-line bg-white/95 shadow-[0_8px_30px_-12px_rgb(11_27_51/0.18)]" : "border-transparent bg-white/95"
      }`}
    >
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2" aria-label={`${site.name} home`} onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map((item) =>
            item.href === "/services" ? (
              <div key={item.href} ref={menuRef} className="flex items-center gap-0.5" onMouseEnter={openMenu} onMouseLeave={closeMenuSoon}>
                <Link href={item.href} className={linkClass(item.href)}>
                  {item.label}
                  {underline(item.href)}
                </Link>
                <button
                  type="button"
                  aria-expanded={menu}
                  aria-controls="services-menu"
                  aria-label="Show all services"
                  onClick={() => setMenu((v) => !v)}
                  className="rounded p-1 text-ink-soft transition-colors hover:text-brand"
                >
                  <ChevronDown size={15} className={`transition-transform duration-300 ${menu ? "rotate-180" : ""}`} aria-hidden />
                </button>

                {/* Mega menu */}
                <div
                  id="services-menu"
                  className={`absolute inset-x-0 top-full border-b border-line bg-white shadow-[0_30px_60px_-30px_rgb(11_27_51/0.35)] transition-all duration-300 ease-out ${
                    menu ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
                  }`}
                >
                  <Container className="grid gap-8 py-8 lg:grid-cols-[1fr_15rem]">
                    <ul className="grid gap-x-4 gap-y-1 sm:grid-cols-2">
                      {serviceLinks.map((s, i) => (
                        <li
                          key={s.slug}
                          className={`transition-all duration-300 ${menu ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"}`}
                          style={{ transitionDelay: menu ? `${i * 25}ms` : "0ms" }}
                        >
                          <Link
                            href={`/services/${s.slug}`}
                            className="group/item flex gap-4 rounded-xl p-3 transition-colors hover:bg-surface"
                          >
                            <ServiceIcon icon={s.icon} size={19} className="h-10 w-10 transition-transform duration-300 group-hover/item:scale-110" />
                            <span>
                              <span className="flex items-center gap-1 text-sm font-semibold text-ink">
                                {s.name}
                                <ArrowRight size={13} className="-translate-x-1 opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100" aria-hidden />
                              </span>
                              <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-muted">{s.short}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="hidden flex-col justify-between rounded-2xl bg-ink p-6 text-white lg:flex">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Not sure where to start?</p>
                        <p className="mt-3 text-sm leading-relaxed text-slate-300">
                          Describe the problem in your own words. We will recommend the smallest sensible first step.
                        </p>
                      </div>
                      <div className="mt-6 space-y-2">
                        <Link href="/quote" className="btn-shine block rounded-lg bg-white px-4 py-2.5 text-center text-sm font-semibold text-ink">
                          Request a quote
                        </Link>
                        <Link href="/services" className="block rounded-lg px-4 py-2 text-center text-sm font-medium text-slate-300 hover:text-white">
                          Compare all services
                        </Link>
                      </div>
                    </div>
                  </Container>
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className={linkClass(item.href)}>
                {item.label}
                {underline(item.href)}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden md:flex">
          <Link href="/quote" className="btn-shine inline-block rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark">
            Request a quote
          </Link>
        </div>

        <button
          type="button"
          className="rounded-md p-2 text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      <ScrollProgress />

      {open && (
        <nav
          id="mobile-nav"
          data-lenis-prevent
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white md:hidden"
          aria-label="Mobile"
        >
          <Container className="flex flex-col py-3">
            {nav.map((item) =>
              item.href === "/services" ? (
                <div key={item.href}>
                  <div className="flex items-center justify-between">
                    <Link href={item.href} onClick={() => setOpen(false)} className={`py-3 text-base font-medium ${isActive(item.href) ? "text-brand" : "text-ink"}`}>
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={mobileServices}
                      aria-controls="mobile-services"
                      aria-label="Show all services"
                      onClick={() => setMobileServices((v) => !v)}
                      className="rounded-md p-2 text-ink-soft"
                    >
                      <ChevronDown size={20} className={`transition-transform duration-300 ${mobileServices ? "rotate-180" : ""}`} aria-hidden />
                    </button>
                  </div>
                  {mobileServices && (
                    <ul id="mobile-services" className="mb-2 space-y-1 border-l-2 border-brand-soft pl-3">
                      {serviceLinks.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services/${s.slug}`} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-lg py-2 text-sm font-medium text-ink-soft">
                            <ServiceIcon icon={s.icon} size={16} className="h-8 w-8" />
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`py-3 text-base font-medium ${isActive(item.href) ? "text-brand" : "text-ink"}`}
                >
                  {item.label}
                </Link>
              ),
            )}
            <Link
              href="/quote"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-brand px-4 py-3 text-center text-base font-semibold text-white"
            >
              Request a quote
            </Link>
          </Container>
        </nav>
      )}
    </header>
  );
}
