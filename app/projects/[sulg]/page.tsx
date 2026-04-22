import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

type ProjectDetailPageProps = {
    params: Promise<{
        slug: string;
    }>;
};

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
    const { slug } = await params;
    const project = projects.find((item) => item.slug === slug);

    if (!project) {
        notFound();
    }

    return (
        <main className="mx-auto min-h-screen max-w-4xl px-6 py-20">
            <div className="space-y-6">
                <div>
                    <p className="text-sm font-medium text-gray-500">PROJECT DETAIL</p>
                    <h1 className="mt-2 text-4xl font-bold text-gray-900">{project.title}</h1>
                    <p className="mt-4 text-lg text-gray-600">{project.summary}</p>
                </div>

                <section className="space-y-3">
                    <h2 className="text-xl font-semibold text-gray-900">소개</h2>
                    <p className="leading-7 text-gray-700">{project.description}</p>
                </section>

                <section className="space-y-3">
                    <h2 className="text-xl font-semibold text-gray-900">기술 스택</h2>
                    <ul className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                            <li
                                key={tech}
                                className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700"
                            >
                                {tech}
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="space-y-3">
                    <h2 className="text-xl font-semibold text-gray-900">링크</h2>
                    <div className="flex flex-wrap gap-3">
                        {project.links.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}