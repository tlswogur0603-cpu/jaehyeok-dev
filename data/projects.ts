import type { ProjectItem } from "@/types/project";

export const projects: ProjectItem[] = [
    {
        slug: "d-agent",
        title: "D-Agent",
        summary: "FastAPI + Gemini 기반 로그 분석 서비스",
        description:
            "보안/운영 로그를 입력하면 AI가 이상 징후, 위험도, 대응 방안을 분석해주는 서비스입니다. 백엔드 API 설계, EC2 배포, 도메인 연결까지 진행했습니다.",

        problem:
            "운영자는 긴 로그를 직접 읽고 핵심 에러와 원인을 빠르게 파악해야 했고, 반복적인 분석에 시간이 많이 들었습니다.",
        solution:
            "로그 전처리와 AI 분석을 결합해 위험도, 문제 요약, 대응 방안을 빠르게 제공하는 구조로 설계했습니다.",
        features: [
            "Gemini 기반 로그 분석",
            "위험도 점수화",
            "이상 징후 및 대응 방안 제안",
            "분석 이력 조회",
        ],
        troubleshooting: [
            "백엔드 응답 구조와 프론트 UI 모델이 달라 hooks 계층에서 매핑 로직을 분리했습니다.",
            "Next.js / Tailwind / TypeScript 설정 충돌을 해결하며 프론트 초기 환경을 정상화했습니다.",
        ],
        learned: [
            "백엔드 응답 모델과 프론트 UI 모델은 분리하는 것이 유지보수에 유리하다는 점을 배웠습니다.",
            "기능 구현뿐 아니라 배포와 구조 설계가 프로젝트 완성도에 큰 영향을 준다는 점을 체감했습니다.",
        ],

        techStack: ["FastAPI", "Next.js", "Docker", "AWS EC2", "Gemini", "Supabase"],
        links: [
            {
                label: "GitHub",
                href: "https://github.com/tlswogur0603-cpu/D-Agent",
            },
            {
                label: "서비스",
                href: "https://여기에-서비스-링크",
            },
        ],
        featured: true,
    },
    {
        slug: "trace-log",
        title: "trace-log",
        summary: "코드를 이해하고 학습하는 과정을 돕는 AI 기반 코드 학습 서비스",
        description:
            "AI를 활용해 코드의 흐름을 분석하고, 라인별 주석과 설명을 통해 복사한 코드를 이해하고 내 것으로 만들 수 있도록 돕는 학습 서비스입니다.",

        problem:
            "코드를 복사해 사용하는 경우가 많지만, 실제로 코드의 흐름과 동작을 충분히 이해하지 못한 채 사용하는 문제가 있었습니다.",
        solution:
            "AI를 활용해 코드 단위로 설명과 주석을 제공하고, 사용자가 복사한 코드를 이해하며 학습할 수 있도록 설계했습니다.",
        features: [
            "AI 기반 코드 설명 제공",
            "라인별 주석 생성",
            "코드 학습 흐름 지원",
            "Supabase 기반 데이터 관리",
        ],
        troubleshooting: [
            "생소한 기술 스택을 익히기 위해 모든 로직에 라인별 주석을 달며 분석하는 방식으로 개발을 진행했습니다.",
            "AI 설명 결과를 학습 도구처럼 활용할 수 있도록 데이터 흐름을 단순하게 구성했습니다.",
        ],
        learned: [
            "AI를 활용한 서비스라도 결국 사용자가 이해하기 쉬운 구조로 설계하는 것이 중요하다는 점을 배웠습니다.",
            "새로운 기술을 익힐 때 직접 주석을 달며 분석하는 방식이 학습에 효과적이라는 점을 경험했습니다.",
        ],

        techStack: ["VS Code", "Git & GitHub", "Notion", "Supabase", "Gemini API"],
        links: [
            {
                label: "GitHub",
                href: "https://github.com/tlswogur0603-cpu/trace_log",
            },
        ],
        featured: false,
    },
    {
        slug: "stockflow",
        title: "StockFlow",
        summary: "투자 판단을 돕는 AI 기반 데이터 분석 대시보드",
        description:
            "투자 데이터를 기반으로 흐름을 분석하고, 사용자가 빠르게 의사결정을 내릴 수 있도록 정보를 제공하는 AI 기반 대시보드입니다.",

        problem:
            "투자 관련 데이터가 분산되어 있어 한눈에 흐름을 파악하고 의사결정에 활용하기 어려운 문제가 있었습니다.",
        solution:
            "데이터를 구조화하고 시각화하여 사용자가 빠르게 투자 흐름을 파악할 수 있도록 설계했습니다.",
        features: [
            "FastAPI 기반 백엔드 로직 구현",
            "PostgreSQL 데이터베이스 설계",
            "Docker 컨테이너 환경 구축",
            "React Native 연동 고려 API 설계",
        ],
        troubleshooting: [
            "모바일 연동을 고려해 백엔드 API 응답 구조를 일관성 있게 설계했습니다.",
            "데이터베이스 구조와 API 구조가 함께 맞물리도록 흐름 중심으로 설계했습니다.",
        ],
        learned: [
            "데이터 구조 설계와 API 설계가 서비스 전체 흐름에 큰 영향을 준다는 점을 배웠습니다.",
            "백엔드와 클라이언트 연동을 고려한 설계가 초기 단계부터 중요하다는 점을 체감했습니다.",
        ],

        techStack: ["FastAPI", "PostgreSQL", "Docker", "React Native"],
        links: [
            {
                label: "GitHub",
                href: "https://github.com/tlswogur0603-cpu/my-fintech-dashboard",
            },
        ],
        featured: false,
    },
];