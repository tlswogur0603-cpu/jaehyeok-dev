export type ProjectLink = {
    label: string;
    href: string;
};

export type ProjectItem = {
    slug: string;
    title: string;
    summary: string;
    description: string;

    // 추가 (상세 페이지용)
    problem: string;
    solution: string;
    features: string[];
    troubleshooting: string[];
    learned: string[];

    techStack: string[];
    links: ProjectLink[];
    featured?: boolean;
};