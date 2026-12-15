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
	whatIDoSummary: string;
	tags: string[];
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
		whatIDoSummary:
			"I audit attack surfaces, harden authentication flows, and build security-first systems that resist real-world threats.",
		tags: ["AppSec", "Threat Modeling", "Zero Trust"],
		illustration: "cybersecurity",
		detail: "Threat Modeling & AppSec",
		actionLabel: "Learn More",
		actionHref: "#skills",
	},
	{
		id: "mobile-app-developer",
		title: "Mobile App Developer",
		description: "Fluid. Native. Cross-Platform.",
		whatIDoSummary:
			"I craft responsive mobile apps with smooth 60fps gestures, offline-ready state, and clean native feel across iOS and Android.",
		tags: ["Cross-Platform", "60fps UI", "Offline-First"],
		illustration: "mobile",
		detail: "iOS & Android Experiences",
		actionLabel: "Learn More",
		actionHref: "#projects",
	},
	{
		id: "frontend-developer",
		title: "Frontend Developer",
		description: "Responsive. Interactive. Crisp.",
		whatIDoSummary:
			"I turn complex interfaces into fast, accessible, motion-driven web experiences with pixel-accurate component systems.",
		tags: ["React", "TypeScript", "Motion"],
		illustration: "frontend",
		detail: "Modern UI & Motion",
		actionLabel: "Learn More",
		actionHref: "#projects",
	},
	{
		id: "backend-developer",
		title: "Backend Developer",
		description: "Scalable. Resilient. Fast.",
		whatIDoSummary:
			"I engineer reliable APIs, relational data models, and low-latency services designed to scale cleanly under load.",
		tags: ["REST & GraphQL", "Databases", "Caching"],
		illustration: "backend",
		detail: "APIs, Data & Architecture",
		actionLabel: "Learn More",
		actionHref: "#skills",
	},
	{
		id: "full-stack-developer",
		title: "Full-Stack Developer",
		description: "End-to-End. Cohesive. Modern.",
		whatIDoSummary:
			"I bridge UI craft and backend architecture—shipping complete, production-ready products from database to deployment.",
		tags: ["End-to-End", "CI/CD", "Cloud"],
		illustration: "fullstack",
		detail: "Frontend to Infrastructure",
		actionLabel: "Learn More",
		actionHref: "#projects",
	},
	{
		id: "software-developer",
		title: "Software Developer",
		description: "Clean Code. Real Solutions.",
		whatIDoSummary:
			"I solve ambiguous engineering problems with modular architecture, maintainable codebases, and pragmatic testing.",
		tags: ["Systems", "Clean Code", "Problem Solving"],
		illustration: "software",
		detail: "Systems & Problem Solving",
		actionLabel: "Learn More",
		actionHref: "#about",
	},
];
