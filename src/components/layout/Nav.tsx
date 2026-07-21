"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { CtaButton } from "@/components/ui/CtaButton";
import { nav } from "@/lib/site";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-[color:var(--color-border)] bg-[#0a0a0a]/80 backdrop-blur"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#hero" aria-label="AL-Fursan home">
          <Logo />
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm text-body transition-colors hover:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <CtaButton href="#contact">Book a free audit</CtaButton>
        </div>

        <button
          type="button"
          className="lg:hidden text-white p-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-0.5 w-6 bg-white mb-1.5" />
          <span className="block h-0.5 w-6 bg-white mb-1.5" />
          <span className="block h-0.5 w-6 bg-white" />
        </button>
      </nav>

      {open && (
        <div className="border-t border-[color:var(--color-border)] bg-[#0a0a0a] px-5 py-4 lg:hidden">
          <ul className="flex flex-col gap-4">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block text-body hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <CtaButton href="#contact" className="w-full">
                Book a free audit
              </CtaButton>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
