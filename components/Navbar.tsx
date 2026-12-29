import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import NavLink from "@/components/NavLink";
import MobileMenu from "@/components/MobileMenu";

export default function Navbar() {
  return (
    <nav className="relative z-50 border-b border-neutral-500/30">
      <div className="mx-auto flex max-w-5xl items-center justify-between p-4">
        <Link href="/" aria-label="Protoporos - αρχική" className="shrink-0">
          <Image
            src="/images/logo-black.png"
            alt="Protoporos"
            width={945}
            height={483}
            className="h-12 w-auto dark:hidden sm:h-14"
            priority
          />
          <Image
            src="/images/logo.png"
            alt=""
            aria-hidden="true"
            width={945}
            height={483}
            className="hidden h-12 w-auto dark:block sm:h-14"
            priority
          />
        </Link>

        <div className="flex items-center gap-2 text-sm">
          <div className="hidden items-center gap-2 sm:flex">
            <NavLink href="/projects">Projects</NavLink>
            <NavLink href="/about">About</NavLink>
          </div>
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>
    </nav>
  );
}