"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Αρχική" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Κλείσιμο με το πλήκτρο Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Κλείσιμο μενού" : "Άνοιγμα μενού"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-500/40 transition-colors hover:bg-foreground/10 sm:hidden"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      <div
        id="mobile-menu"
        inert={!open}
        className={`absolute inset-x-0 top-full grid bg-background transition-[grid-template-rows] duration-300 sm:hidden ${
          open
            ? "grid-rows-[1fr] border-b border-neutral-500/30"
            : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="mx-auto max-w-5xl p-4">
            <li className="overflow-hidden rounded-xl border border-neutral-500/40">
              {links.map((link, i) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`flex items-center justify-between px-5 py-5 text-2xl font-bold transition-colors ${
                    i > 0 ? "border-t border-neutral-500/40" : ""
                  } ${
                    isActive(link.href)
                      ? "bg-accent text-background"
                      : "hover:bg-foreground/10"
                  }`}
                >
                  {link.label}
                  <span aria-hidden="true">→</span>
                </Link>
              ))}
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}