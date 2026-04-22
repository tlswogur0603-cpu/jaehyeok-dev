import { projects } from "@/data/projects";
import ProjectCard from "@/components/project/ProjectCard";

export default function ProjectSection() {
    return (
        <section className="mx-auto max-w-5xl px-6 py-16">
            <div className="mb-8 space-y-2">
                <p className="text-sm font-medium text-gray-500">PROJECTS</p>
                <h2 className="text-3xl font-bold text-gray-900">프로젝트</h2>
                <p className="text-gray-600">
                    AI 도구를 활용하여 설계부터 구현, 배포까지 진행한 프로젝트입니다.
                </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
                {projects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                ))}
            </div>
        </section>
    );
}