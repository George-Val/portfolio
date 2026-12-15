import Image from "next/image";
import type { Project } from "@/data/projects";
import Link from "next/link";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`}>
        <article className="rounded-xl border border-neutral-500/30 overflow-hidden transition hover:-translate-y-1 hover:border-neutral-400">
        <Image
            src={project.image}
            alt={project.title}
            width={600}
            height={400}
            className="w-full h-48 object-cover"
        />
        <div className="p-4">
            <h3 className="text-lg font-semibold">{project.title}</h3>
            <p className="mt-1 text-sm opacity-80">{project.description}</p>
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
        </div>
        </article>
    </Link>
  );
}