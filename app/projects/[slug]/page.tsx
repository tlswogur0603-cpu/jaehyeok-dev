import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

type Props = {
    params: Promise<{
        slug: string;
    }>;
};

export default async function ProjectDetailPage({ params }: Props) {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        notFound();
    }

    return (
        <main className="mx-auto max-w-4xl px-6 py-20 space-y-12">
            <section>
                <h1 className="text-4xl font-bold text-gray-900">{project.title}</h1>
                <p className="mt-4 text-lg text-gray-600">{project.summary}</p>
            </section>

            <section>
                <h2 className="mb-3 text-2xl font-semibold">프로젝트 소개</h2>
                <p className="leading-7 text-gray-700">{project.description}</p>
            </section>

            <section>
                <h2 className="mb-3 text-2xl font-semibold">문제 상황</h2>
                <p className="leading-7 text-gray-700">{project.problem}</p>
            </section>

            <section>
                <h2 className="mb-3 text-2xl font-semibold">해결 방법</h2>
                <p className="leading-7 text-gray-700">{project.solution}</p>
            </section>

            <section>
                <h2 className="mb-3 text-2xl font-semibold">핵심 기능</h2>
                <ul className="list-disc space-y-2 pl-6 text-gray-700">
                    {project.features.map((f, i) => (
                        <li key={i}>{f}</li>
                    ))}
                </ul>
            </section>

            <section>
                <h2 className="mb-3 text-2xl font-semibold">기술 스택</h2>
                <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                        <span
                            key={tech}
                            className="rounded-full bg-gray-100 px-3 py-1 text-sm"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </section>

            <section>
                <h2 className="mb-3 text-2xl font-semibold">트러블슈팅</h2>
                <ul className="list-disc space-y-2 pl-6 text-gray-700">
                    {project.troubleshooting.map((t, i) => (
                        <li key={i}>{t}</li>
                    ))}
                </ul>
            </section>

            <section>
                <h2 className="mb-3 text-2xl font-semibold">배운 점</h2>
                <ul className="list-disc space-y-2 pl-6 text-gray-700">
                    {project.learned.map((l, i) => (
                        <li key={i}>{l}</li>
                    ))}
                </ul>
            </section>

            <section>
                <h2 className="mb-3 text-2xl font-semibold">링크</h2>
                <div className="flex gap-4">
                    {project.links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            className="rounded-lg bg-black px-4 py-2 text-white"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            </section>
        </main>
    );
}