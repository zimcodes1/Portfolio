export type RoleIllustrationType =
	| "cybersecurity"
	| "mobile"
	| "frontend"
	| "backend"
	| "fullstack"
	| "software";

export interface RoleItem {
	id: string;
	title: string;
	description: string;
	illustration: RoleIllustrationType;
	detail?: string;
	actionLabel: string;
	actionHref: string;
}

export const ROLES: RoleItem[] = [
	{
		id: "cybersecurity-expert",
		title: "Cybersecurity Expert",
		description: "Secure. Protect. Harden.",
		illustration: "cybersecurity",
		detail: "Threat Modeling & AppSec",
		actionLabel: "Learn More",
		actionHref: "#skills",
	},
	{
		id: "mobile-app-developer",
		title: "Mobile App Developer",
		description: "Fluid. Native. Cross-Platform.",
		illustration: "mobile",
		detail: "iOS & Android Experiences",
		actionLabel: "Learn More",
		actionHref: "#projects",
	},
	{
		id: "frontend-developer",
		title: "Frontend Developer",
		description: "Responsive. Interactive. Crisp.",
		illustration: "frontend",
		detail: "Modern UI & Motion",
		actionLabel: "Learn More",
		actionHref: "#projects",
	},
	{
		id: "backend-developer",
		title: "Backend Developer",
		description: "Scalable. Resilient. Fast.",
		illustration: "backend",
		detail: "APIs, Data & Architecture",
		actionLabel: "Learn More",
		actionHref: "#skills",
	},
	{
		id: "full-stack-developer",
		title: "Full-Stack Developer",
		description: "End-to-End. Cohesive. Modern.",
		illustration: "fullstack",
		detail: "Frontend to Infrastructure",
		actionLabel: "Learn More",
		actionHref: "#projects",
	},
	{
		id: "software-developer",
		title: "Software Developer",
		description: "Clean Code. Real Solutions.",
		illustration: "software",
		detail: "Systems & Problem Solving",
		actionLabel: "Learn More",
		actionHref: "#about",
	},
];
