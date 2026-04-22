import { projects } from "@/data/projects";
import ProjectCard from "@/components/project/ProjectCard";

export default function ProjectsPage() {
    return (
        <main className="mx-auto max-w-5xl px-6 py-20 space-y-12">

            {/* 제목 영역 */}
            <section className="space-y-3">
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Projects
                </p>
                <h1 className="text-3xl font-bold text-gray-900">
                    프로젝트
                </h1>
                <p className="text-gray-600">
                    진행한 프로젝트들을 정리했습니다.
                </p>
            </section>

            {/* 프로젝트 리스트 */}
            <section className="grid gap-6">
                {projects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                ))}
            </section>

        </main>
    );
}