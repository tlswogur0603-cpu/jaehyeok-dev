import Link from "next/link";
import type { ProjectItem } from "@/types/project";

type ProjectCardProps = {
    project: ProjectItem;
};

function getStatusLabel(status: ProjectItem["status"]) {
    switch (status) {
        case "in-progress":
            return "진행 중";
        case "completed":
            return "완료";
        case "archived":
            return "보류";
        default:
            return "";
    }
}

export default function ProjectCard({ project }: ProjectCardProps) {
    return (
        <article className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1.5 hover:shadow-lg">
            <div className="flex h-full flex-col justify-between gap-6">
                <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-gray-900 px-3 py-1 text-xs font-semibold text-white">
                            {getStatusLabel(project.status)}
                        </span>

                        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                            {project.role}
                        </span>
                    </div>

                    <div className="space-y-2">
                        <h3 className="text-lg font-semibold text-gray-900 sm:text-xl">
                            {project.title}
                        </h3>

                        <p className="text-sm font-medium text-gray-500">
                            {project.summary}
                        </p>

                        <p className="text-sm font-semibold text-gray-800">
                            {project.oneLiner}
                        </p>
                    </div>

                    <p className="line-clamp-2 text-sm leading-6 text-gray-700">
                        {project.description}
                    </p>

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
                </div>

                <div className="flex flex-wrap gap-2 pt-2 sm:gap-3">
                    <Link
                        href={`/projects/${project.slug}`}
                        className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
                    >
                        상세 보기
                    </Link>

                    {project.links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-gray-900 hover:text-gray-900"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            </div>
        </article>
    );
}