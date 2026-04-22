import type { ProjectItem } from "@/types/project";

export const projects: ProjectItem[] = [
    {
        slug: "d-agent",
        title: "D-Agent",
        summary: "FastAPI + Gemini 기반 로그 분석 서비스",
        description:
            "보안/운영 로그를 입력하면 AI가 이상 징후, 위험도, 대응 방안을 분석해주는 서비스입니다. 백엔드 API 설계, EC2 배포, 도메인 연결까지 진행했습니다.",
        techStack: ["FastAPI", "Next.js", "Docker", "AWS EC2", "Gemini", "Supabase"],
        links: [
            {
                label: "GitHub",
                href: "https://github.com/여기에-깃허브-링크",
            },
            {
                label: "서비스",
                href: "https://여기에-서비스-링크",
            },
        ],
        featured: true,
    },
];