import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-neutral-500/30">
      <div className="mx-auto flex max-w-5xl items-center justify-between p-4">
        <Link href="/" aria-label="Protoporos - αρχική" className="shrink-0">
          <Image
            src="/images/logo.png"
            alt="Protoporos"
            width={945}
            height={483}
            className="h-10 w-auto object-contain"
            unoptimized
            priority
          />
        </Link>
        <div className="flex gap-6 text-sm">
          <Link href="/projects" className="hover:underline">
            Projects
          </Link>
          <Link href="/about" className="hover:underline">
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}