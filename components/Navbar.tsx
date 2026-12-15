import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-neutral-500/30">
      <div className="mx-auto flex max-w-5xl items-center justify-between p-4">
        <Link href="/" className="text-lg font-bold">
          Portfolio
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