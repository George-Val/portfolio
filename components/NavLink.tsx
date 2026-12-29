"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`rounded-lg px-3 py-2 transition-colors hover:bg-foreground/10 hover:text-accent ${
        active ? "bg-foreground/10 text-accent" : ""
      }`}
    >
      {children}
    </Link>
  );
}