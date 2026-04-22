export type ProjectLink = {
    label: string;
    href: string;
};

export type ProjectItem = {
    slug: string;
    title: string;
    summary: string;
    description: string;
    techStack: string[];
    links: ProjectLink[];
    featured?: boolean;
};