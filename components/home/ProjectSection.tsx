import { projects } from "@/data/projects";
import ProjectCard from "@/components/project/ProjectCard";

export default function ProjectSection() {
    return (
        <section className="mx-auto max-w-5xl px-6 py-16">
            <div className="mb-8 space-y-2">
                <p className="text-sm font-medium text-gray-500">PROJECTS</p>
                <h2 className="text-3xl font-bold text-gray-900">프로젝트</h2>
                <p className="text-gray-600">직접 설계하고 구현한 프로젝트입니다.</p>
            </div>

            <div className="grid gap-6">
                {projects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                ))}
            </div>
        </section>
    );
}