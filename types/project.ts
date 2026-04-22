export type ProjectLink = {
    label: string;
    href: string;
};

export type ProjectStatus = "in-progress" | "completed" | "archived";

export type ProjectItem = {
    slug: string;
    title: string;
    summary: string;
    description: string;

    // 카드/목록용 추가 정보
    oneLiner: string;
    role: string;
    status: ProjectStatus;

    // 상세 페이지용
    problem: string;
    solution: string;
    features: string[];
    troubleshooting: string[];
    learned: string[];

    techStack: string[];
    links: ProjectLink[];
    featured?: boolean;
};