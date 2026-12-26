import Link from "next/link";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <main className="mx-auto max-w-5xl p-8">
      <section className="py-16">
        <h1 className="text-4xl font-bold sm:text-5xl">Καλώς ήρθατε στο Protoporos</h1>
        <p className="mt-4 max-w-xl text-lg opacity-80">
          Σχεδιάζω και φτιάχνω sites με WordPress και Next.js. Δες μερικά από τα projects μου.
        </p>
        <Link
          href="/projects"
          className="mt-6 inline-block rounded-lg border border-[var(--accent)] px-5 py-2 text-[var(--accent)] transition hover:bg-[var(--accent)] hover:text-black"
        >
          Δες τα projects μου
        </Link>
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-semibold">Επιλεγμένα projects</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </main>
  );
}