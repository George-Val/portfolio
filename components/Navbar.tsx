import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  return (
    <nav className="border-b border-neutral-500/30">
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
          <Link
            href="/projects"
            className="rounded-lg px-3 py-2 transition-colors hover:bg-foreground/10 hover:text-accent"
          >
            Projects
          </Link>
          <Link
            href="/about"
            className="rounded-lg px-3 py-2 transition-colors hover:bg-foreground/10 hover:text-accent"
          >
            About
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}