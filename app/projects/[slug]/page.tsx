import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <main className="mx-auto max-w-3xl p-8">
      <Link href="/projects" className="text-sm opacity-70 hover:underline">
        ← Πίσω στα projects
      </Link>

      <h1 className="mt-4 text-3xl font-bold">{project.title}</h1>

      <div className="mt-3 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-neutral-500/40 px-2 py-0.5 text-xs"
          >
            {tag}
          </span>
        ))}
      </div>

      <Image
        src={project.image}
        alt={project.title}
        width={1200}
        height={800}
        className="mt-6 w-full rounded-xl"
      />

      <p className="mt-6 text-lg opacity-90">{project.details}</p>

    <a
    href={project.url}
    target="_blank"
    rel="noopener noreferrer"
    className="mt-8 inline-block rounded-lg border border-neutral-500/40 px-5 py-2 transition hover:border-neutral-300"
    >
    Επίσκεψη στο site ↗
    </a>
    </main>
  );
}