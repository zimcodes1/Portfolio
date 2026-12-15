import { Mail, Linkedin, Github } from "lucide-react";
import XLogo from "../components/ui/svgs/XLogo";
import WhatsAppIcon from "../components/ui/svgs/WhatsApp";
import {
	HomeIcon,
	BrainCircuit,
	LayoutListIcon,
	BadgeInfoIcon,
	MessageCircleMore,
	Code2,
	Server,
	Smartphone,
	Wrench,
	Shield,
	LayoutGrid,
} from "lucide-react";

//Timeline Data for About Section

export const timeline = [
	{
		year: "2020 - 2023",
		title: "Diploma in Computer Science",
		description:
			"Foundational studies covering programming, data structures, algorithms, and software development principles.",
		done: true,
	},
	{
		year: "2023 - 2024",
		title: "Community & Hackathons",
		description:
			"Participated in tech communities, hackathons, and open-source projects to sharpen practical skills.",
		done: true,
	},
	{
		year: "2024 - Present",
		title: "B.Sc Cybersecurity",
		description:
			"Pursuing a Bachelor's in Cybersecurity — network security, ethical hacking, cryptography, and secure development.",
		done: false,
	},
];

//Contact info for Contact Section

export const contacts = [
	{
		icon: <Mail className="w-4 h-4" />,
		label: "Email",
		value: "azimehobadiah1@gmail.com",
		href: "mailto:azimehobadiah1@gmail.com",
	},
	{
		icon: <Linkedin className="w-4 h-4" />,
		label: "LinkedIn",
		value: "linkedin.com/in/azimeh",
		href: "https://www.linkedin.com/in/azimeh",
	},
	{
		icon: <Github className="w-4 h-4" />,
		label: "GitHub",
		value: "github.com/zimcodes1",
		href: "https://github.com/zimcodes1",
	},
	{
		icon: <WhatsAppIcon />,
		label: "WhatsApp",
		value: "+234 707 143 0030",
		href: "https://wa.me/qr/SHDC4BMBJLIKH1",
	},
];

//Footer Section Data
export const socialLinks = [
	{
		name: "GitHub",
		url: "https://github.com/zimcodes1",
		icon: <Github className="w-4 h-4" />,
	},
	{
		name: "LinkedIn",
		url: "https://www.linkedin.com/in/azimeh",
		icon: <Linkedin className="w-4 h-4" />,
	},
	{ name: "X", url: "https://x.com/azimeho", icon: <XLogo /> },
	{
		name: "Email",
		url: "mailto:azimehobadiah1@gmail.com",
		icon: <Mail className="w-4 h-4" />,
	},
	{
		name: "WhatsApp",
		url: "https://wa.me/qr/SHDC4BMBJLIKH1",
		icon: <WhatsAppIcon />,
	},
];

export const navLinks = [
	{ label: "Skills", href: "#skills" },
	{ label: "Projects", href: "#projects" },
	{ label: "About", href: "#about" },
	{ label: "Contact", href: "#contact" },
];

//Navitems for the Navigation Menu
export const navItems = [
	{
		name: "Home",
		href: "#home",
		id: "home",
		icon: <HomeIcon className="w-5 h-5" />,
	},
	{
		name: "Skills",
		href: "#skills",
		id: "skills",
		icon: <BrainCircuit className="w-5 h-5" />,
	},
	{
		name: "Projects",
		href: "#projects",
		id: "projects",
		icon: <LayoutListIcon className="w-5 h-5" />,
	},
	{
		name: "About",
		href: "#about",
		id: "about",
		icon: <BadgeInfoIcon className="w-5 h-5" />,
	},
	{
		name: "Contact",
		href: "#contact",
		id: "contact",
		icon: <MessageCircleMore className="w-5 h-5" />,
	},
];

// List of my projects, to be displayed at the "Featured Projects" section
export const projects = [
	{
		title: "Libronet",
		description: "Open-source E-library website for books.",
		image: "/images/projects/libronet.png",
		tech: ["React", "TypeScript", "Tailwind", "Django"],
		github: "https://github.com/zimcodes1/E-Library",
		demo: "https://libronet.vercel.app/",
	},
	{
		title: "Dispensar",
		description: "Pharmacy management — simplified and powerful.",
		image: "/images/projects/dispensar.png",
		tech: ["React", "TypeScript", "Django"],
		github: "https://github.com/zimcodes1/Dispensar",
		demo: "https://dispensar.vercel.app",
	},
	{
		title: "PhishShield",
		description: "AI-Powered Phishing detection system for email and web apps",
		image: "/images/projects/phishshield.png",
		tech: ["React", "Tailwind", "Python", "Manifest v3", "FastAPI"],
		github: "https://github.com/zimcodes1/PHISHIELD",
		demo: "https://phishield-ai.vercel.app/",
	},
	{
		title: "Medika",
		description: "Search & find your favourite doctor.",
		image: "/images/projects/medika.png",
		tech: ["React", "JavaScript", "Tailwind"],
		github: "https://github.com/zimcodes1/MEDIKA",
		demo: "https://medika-azi.vercel.app/",
	},
	{
		title: "Spotify Clone",
		description: "Discover a world of music and podcasts.",
		image: "/images/projects/spotify.png",
		tech: ["React", "Tailwind"],
		github: "https://github.com/zimcodes1/Spotify-Clone",
		demo: "https://spotify-clone-azi.vercel.app/",
	},
	{
		title: "WEDA",
		description: "Real-time weather app with forecasts via OpenMeteo API.",
		image: "/images/projects/weda.png",
		tech: ["React", "TypeScript", "OpenMeteo API", "Tailwind"],
		github: "https://github.com/zimcodes1/WEDA",
		demo: "https://weda-azi.vercel.app/",
	},
];

//Skills and relevant data

const cdn = (name: string) =>
	`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`;

export interface SkillItem {
	name: string;
	img: string;
	tier: string;
	invertOnDark?: boolean;
	summary: string;
	howIUseIt: string;
	highlights: string[];
}

export interface SkillCategory {
	id: string;
	title: string;
	shortTitle: string;
	icon: React.ReactNode;
	skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
	{
		id: "frontend",
		title: "Frontend Development",
		shortTitle: "Frontend",
		icon: <Code2 className="w-4 h-4" />,
		skills: [
			{
				name: "React",
				img: cdn("react"),
				tier: "Advanced",
				summary: "Component-driven library for building reactive, state-managed user interfaces.",
				howIUseIt:
					"My primary UI foundation across projects like Libronet, Dispensar, and PhishShield—structuring reusable hooks, clean state flows, and responsive layouts.",
				highlights: ["Custom Hooks", "Component Systems", "SPAs"],
			},
			{
				name: "TypeScript",
				img: cdn("typescript"),
				tier: "Proficient",
				summary: "Statically typed superset of JavaScript for safer, self-documenting codebases.",
				howIUseIt:
					"I use TypeScript across frontend and API integration layers to catch edge cases early, model domain entities cleanly, and keep refactoring predictable.",
				highlights: ["Type Modeling", "Strict APIs", "DX"],
			},
			{
				name: "Next.js",
				img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
				tier: "Proficient",
				invertOnDark: true,
				summary: "Full-stack React framework with SSR, routing, and edge-ready optimization.",
				howIUseIt:
					"Used for SEO-friendly web apps, fast server-rendered pages, and streamlined route-based code splitting.",
				highlights: ["App Router", "SSR", "Performance"],
			},
			{
				name: "Tailwind CSS",
				img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
				tier: "Proficient",
				summary: "Utility-first CSS framework for rapid, consistent, and responsive styling.",
				howIUseIt:
					"I pair Tailwind with custom design tokens to craft dark minimalist UIs, responsive grids, and subtle glassmorphism without CSS bloat.",
				highlights: ["Responsive UI", "Design Tokens", "Rapid Styling"],
			},
			{
				name: "JavaScript",
				img: cdn("javascript"),
				tier: "Proficient",
				summary: "Core web language powering interactive browser logic and asynchronous workflows.",
				howIUseIt:
					"Applied for DOM orchestration, browser extensions (like PhishShield Manifest v3), and async API data pipelines.",
				highlights: ["ES6+", "Async/Await", "Browser APIs"],
			},
			{
				name: "Framer Motion",
				img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/framermotion/framermotion-original.svg",
				tier: "Proficient",
				invertOnDark: true,
				summary: "Production-grade motion library for fluid gestures, scroll animations, and transitions.",
				howIUseIt:
					"Used to choreograph GPU-composited micro-interactions, scroll-linked animations, and accessible reduced-motion fallbacks.",
				highlights: ["Scroll Animations", "3D Transforms", "Micro-interactions"],
			},
		],
	},
	{
		id: "backend",
		title: "Backend Development",
		shortTitle: "Backend",
		icon: <Server className="w-4 h-4" />,
		skills: [
			{
				name: "Node.js",
				img: cdn("nodejs"),
				tier: "Advanced",
				summary: "Event-driven JavaScript runtime for scalable network services and APIs.",
				howIUseIt:
					"I build lightweight REST services, real-time backends, and tooling scripts with clean middleware and async error handling.",
				highlights: ["REST APIs", "Async I/O", "Middleware"],
			},
			{
				name: "Python",
				img: cdn("python"),
				tier: "Proficient",
				summary: "Versatile language for backend services, automation, and security tooling.",
				howIUseIt:
					"My go-to for Django/FastAPI backends, AI-powered detection pipelines in PhishShield, and scripting security checks.",
				highlights: ["APIs", "Automation", "Security Scripting"],
			},
			{
				name: "Django",
				img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
				tier: "Median",
				invertOnDark: true,
				summary: "Batteries-included Python web framework with ORM, auth, and admin out of the box.",
				howIUseIt:
					"Powers the backend of Libronet and Dispensar—handling authentication, role-based access, and structured relational models.",
				highlights: ["ORM", "Auth & RBAC", "DRF"],
			},
			{
				name: "FastAPI",
				img: cdn("fastapi"),
				tier: "Intermediate",
				summary: "High-performance async Python framework with automatic OpenAPI validation.",
				howIUseIt:
					"Used in PhishShield to serve low-latency ML inference endpoints with strict Pydantic request/response schemas.",
				highlights: ["Async Endpoints", "Pydantic", "OpenAPI"],
			},
			{
				name: "PostgreSQL",
				img: cdn("postgresql"),
				tier: "Intermediate",
				summary: "Battle-tested relational database known for reliability and rich querying.",
				howIUseIt:
					"I design normalized schemas, indexed queries, and transactional data models for production web applications.",
				highlights: ["Schema Design", "Indexing", "Transactions"],
			},
			{
				name: "Redis",
				img: cdn("redis"),
				tier: "Intermediate",
				summary: "In-memory data store for caching, rate limiting, and fast session state.",
				howIUseIt:
					"Applied for API response caching, token/session management, and protecting endpoints with rate-limiting.",
				highlights: ["Caching", "Rate Limiting", "Sessions"],
			},
		],
	},
	{
		id: "mobile",
		title: "Mobile Development",
		shortTitle: "Mobile",
		icon: <Smartphone className="w-4 h-4" />,
		skills: [
			{
				name: "React Native",
				img: cdn("react"),
				tier: "Proficient",
				summary: "Cross-platform framework for building native iOS and Android apps in React.",
				howIUseIt:
					"I share business logic and TypeScript types across platforms while crafting smooth 60fps navigation and native-feeling lists.",
				highlights: ["Cross-Platform", "Native Modules", "60fps UI"],
			},
			{
				name: "Expo",
				img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/expo/expo-original.svg",
				tier: "Intermediate",
				invertOnDark: true,
				summary: "Developer platform and toolchain that accelerates React Native builds and OTA updates.",
				howIUseIt:
					"Used for rapid prototyping, device APIs (camera, notifications, secure storage), and streamlined EAS builds.",
				highlights: ["EAS Build", "Device APIs", "OTA Updates"],
			},
			{
				name: "Flutter",
				img: cdn("flutter"),
				tier: "Intermediate",
				summary: "UI toolkit for compiling fast, expressive cross-platform mobile applications.",
				howIUseIt:
					"Explored for custom widget compositions and consistent rendering across Android and iOS screen densities.",
				highlights: ["Custom Widgets", "Material & Cupertino", "Dart"],
			},
			{
				name: "Android",
				img: cdn("android"),
				tier: "Intermediate",
				summary: "Mobile ecosystem and SDK for building and debugging Android applications.",
				howIUseIt:
					"I test layouts across varied screen sizes, configure app permissions/manifests, and profile runtime performance.",
				highlights: ["Permissions", "APK/AAB Builds", "Debugging"],
			},
			{
				name: "iOS",
				img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg",
				tier: "Intermediate",
				invertOnDark: true,
				summary: "Apple's mobile platform with strict human-interface and privacy standards.",
				howIUseIt:
					"I design safe-area-aware interfaces, gesture-friendly navigation, and platform-appropriate typography.",
				highlights: ["HIG", "Safe Areas", "Gestures"],
			},
			{
				name: "Firebase",
				img: cdn("firebase"),
				tier: "Intermediate",
				summary: "Backend-as-a-service for mobile auth, real-time sync, and push notifications.",
				howIUseIt:
					"Integrated for lightweight mobile authentication, cloud messaging, and real-time data synchronization.",
				highlights: ["Auth", "Push Notifications", "Realtime Sync"],
			},
		],
	},
	{
		id: "cybersecurity",
		title: "Cybersecurity",
		shortTitle: "Security",
		icon: <Shield className="w-4 h-4" />,
		skills: [
			{
				name: "Network Security",
				img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
				tier: "Intermediate",
				summary: "Securing traffic, protocols, and host perimeters against unauthorized access.",
				howIUseIt:
					"Part of my B.Sc Cybersecurity focus—analyzing packet flows, hardening Linux hosts, and configuring firewall/TLS rules.",
				highlights: ["Traffic Analysis", "TLS/HTTPS", "Hardening"],
			},
			{
				name: "Penetration Testing",
				img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg",
				tier: "Intermediate",
				invertOnDark: true,
				summary: "Ethical simulation of real-world attacks to uncover vulnerabilities before adversaries.",
				howIUseIt:
					"I test web apps against OWASP Top 10 vectors (XSS, CSRF, auth bypasses) and automate recon checks with Bash and Python.",
				highlights: ["OWASP Top 10", "Recon", "AppSec Audits"],
			},
			{
				name: "Cryptography",
				img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
				tier: "Intermediate",
				summary: "Applied encryption, hashing, and key management to protect data confidentiality and integrity.",
				howIUseIt:
					"I implement secure password hashing, JWT/HMAC verification, and encrypted token storage in backend and mobile apps.",
				highlights: ["Hashing", "JWT & HMAC", "Key Hygiene"],
			},
			{
				name: "Risk Assessment",
				img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
				tier: "Intermediate",
				invertOnDark: true,
				summary: "Threat modeling and prioritizing security controls based on likelihood and impact.",
				howIUseIt:
					"Applied during architecture design—mapping trust boundaries, dependency risks, and least-privilege access.",
				highlights: ["Threat Modeling", "Least Privilege", "Dependency Audits"],
			},
			{
				name: "Phishing Defense",
				img: cdn("chrome"),
				tier: "Intermediate",
				summary: "Detecting and mitigating deceptive URLs, malicious payloads, and social-engineering vectors.",
				howIUseIt:
					"Built PhishShield—combining a Manifest v3 browser extension with a FastAPI backend to flag suspicious links in real time.",
				highlights: ["URL Inspection", "Manifest v3", "Real-Time Alerts"],
			},
			{
				name: "Secure Coding",
				img: cdn("typescript"),
				tier: "Proficient",
				summary: "Writing defensive software that validates inputs and prevents injection or privilege escalation.",
				howIUseIt:
					"I enforce strict schema validation, parameterized queries, CSP headers, and sanitized rendering in every project.",
				highlights: ["Input Validation", "CSP", "Zero Trust"],
			},
		],
	},
	{
		id: "tools",
		title: "Tools & Deployment",
		shortTitle: "Tools & Cloud",
		icon: <Wrench className="w-4 h-4" />,
		skills: [
			{
				name: "Git",
				img: cdn("git"),
				tier: "Proficient",
				summary: "Distributed version control for clean history, branching, and collaborative workflows.",
				howIUseIt:
					"Daily workflow for feature branching, atomic commits, code reviews, and managing releases cleanly.",
				highlights: ["Branching", "Code Review", "Release Flow"],
			},
			{
				name: "Docker",
				img: cdn("docker"),
				tier: "Intermediate",
				summary: "Containerization platform for reproducible development and deployment environments.",
				howIUseIt:
					"I containerize backend services and databases so local development matches production without environment drift.",
				highlights: ["Containers", "Docker Compose", "Reproducibility"],
			},
			{
				name: "AWS",
				img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
				tier: "Intermediate",
				invertOnDark: true,
				summary: "Cloud infrastructure for compute, object storage, and scalable application hosting.",
				howIUseIt:
					"Used for cloud storage, IAM least-privilege policies, and deploying backend workloads.",
				highlights: ["IAM", "Storage", "Cloud Hosting"],
			},
			{
				name: "Vercel",
				img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
				tier: "Proficient",
				invertOnDark: true,
				summary: "Zero-config edge deployment platform with instant preview URLs for frontend apps.",
				howIUseIt:
					"Hosts my live web apps (Libronet, Dispensar, PhishShield, Medika) with automated Git-triggered CI/CD.",
				highlights: ["Preview Deploys", "Edge CDN", "CI/CD"],
			},
			{
				name: "GitHub Actions",
				img: cdn("githubactions"),
				tier: "Intermediate",
				summary: "Automated CI/CD pipelines for linting, testing, and building on every push.",
				howIUseIt:
					"Configured to run TypeScript checks, ESLint, and build verification before merging changes.",
				highlights: ["CI Pipelines", "Automated Checks", "Workflows"],
			},
			{
				name: "Linux",
				img: cdn("linux"),
				tier: "Proficient",
				summary: "Open-source OS powering servers, containers, and security environments.",
				howIUseIt:
					"My daily development and server environment—comfortable with shell scripting, process management, and permissions.",
				highlights: ["Shell", "Permissions", "Server Ops"],
			},
		],
	},
	{
		id: "others",
		title: "Web & Extensions",
		shortTitle: "More",
		icon: <LayoutGrid className="w-4 h-4" />,
		skills: [
			{
				name: "Browser Extensions",
				img: cdn("chrome"),
				tier: "Intermediate",
				summary: "Extending browser capabilities with background service workers and content scripts.",
				howIUseIt:
					"Built Manifest v3 extensions (PhishShield) that inspect page context safely and communicate with external APIs.",
				highlights: ["Manifest v3", "Service Workers", "Content Scripts"],
			},
			{
				name: "HTML5",
				img: cdn("html5"),
				tier: "Proficient",
				summary: "Semantic markup foundation for accessible, SEO-friendly web documents.",
				howIUseIt:
					"I structure interfaces with proper landmarks, ARIA attributes, and keyboard-accessible controls.",
				highlights: ["Semantics", "Accessibility", "ARIA"],
			},
			{
				name: "CSS3",
				img: cdn("css3"),
				tier: "Proficient",
				summary: "Modern styling with Grid, Flexbox, 3D transforms, and custom properties.",
				howIUseIt:
					"Used alongside Tailwind for custom keyframe animations, 3D perspective transforms, and responsive layouts.",
				highlights: ["Grid & Flexbox", "3D Transforms", "Custom Props"],
			},
			{
				name: "REST APIs",
				img: cdn("postman"),
				tier: "Proficient",
				summary: "Resource-oriented HTTP APIs for predictable client-server communication.",
				howIUseIt:
					"I design, test, and document clean endpoints with proper status codes, pagination, and error contracts.",
				highlights: ["HTTP Contracts", "Testing", "Integration"],
			},
		],
	},
];

export const tierColor: Record<string, string> = {
	Advanced: "#05df72",
	Proficient: "#05df72cc",
	Intermediate: "#ffffff80",
	Median: "#ffffff60",
	Beginner: "#ffffff40",
};
