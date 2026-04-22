import Link from "next/link";
import type { ProjectItem } from "@/types/project";

type ProjectCardProps = {
    project: ProjectItem;
};

export default function ProjectCard({ project }: ProjectCardProps) {
    return (
        <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="space-y-3">
                <div>
                    <h3 className="text-xl font-semibold text-gray-900">{project.title}</h3>
                    <p className="mt-2 text-sm text-gray-600">{project.summary}</p>
                </div>

                <p className="text-sm leading-6 text-gray-700">{project.description}</p>

                <ul className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                        <li
                            key={tech}
                            className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
                        >
                            {tech}
                        </li>
                    ))}
                </ul>

                <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                        href={`/projects/${project.slug}`}
                        className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white"
                    >
                        상세 보기
                    </Link>

                    {project.links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            </div>
        </article>
    );
}