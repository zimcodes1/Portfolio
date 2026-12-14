import { useEffect, useRef, useState } from "react";
import {
	motion,
	type MotionValue,
	useMotionValueEvent,
	useReducedMotion,
	useScroll,
	useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ROLES, type RoleItem } from "../data/roles";
import WhatIDoIllustration from "./ui/WhatIDoIllustration";

const TOTAL_PAGES = ROLES.length;

interface FastTypewriterProps {
	text: string;
	isActive: boolean;
	className?: string;
	speedMs?: number;
	charsPerTick?: number;
	showCursor?: boolean;
}

const FastTypewriter = ({
	text,
	isActive,
	className = "",
	speedMs = 14,
	charsPerTick = 2,
	showCursor = true,
}: FastTypewriterProps) => {
	const reduceMotion = useReducedMotion();
	const [count, setCount] = useState(0);

	useEffect(() => {
		if (reduceMotion || !isActive) {
			return;
		}

		let current = 0;
		const interval = setInterval(() => {
			current = Math.min(text.length, current + charsPerTick);
			setCount(current);
			if (current >= text.length) {
				clearInterval(interval);
			}
		}, speedMs);

		return () => clearInterval(interval);
	}, [text, isActive, speedMs, charsPerTick, reduceMotion]);

	const visible = reduceMotion ? text : text.slice(0, count);
	const isTyping = !reduceMotion && isActive && count < text.length;

	return (
		<span className={className}>
			{visible}
			{showCursor && isTyping && (
				<span
					className="inline-block w-0.5 h-[0.95em] ml-0.5 align-middle bg-[#05df72] animate-pulse"
					aria-hidden="true"
				/>
			)}
		</span>
	);
};

interface TextPageProps {
	role: RoleItem;
	index: number;
	isActive: boolean;
	compact?: boolean;
}

const TextPage = ({
	role,
	index,
	isActive,
	compact = false,
}: TextPageProps) => {
	const pageNum = String(index + 1).padStart(2, "0");
	const totalNum = String(TOTAL_PAGES).padStart(2, "0");

	return (
		<div
			className={`w-full h-full flex flex-col justify-between bg-[#0c100e] ${
				compact ? "p-5" : "p-7 lg:p-10"
			}`}
		>
			{/* Top meta */}
			<div className="flex items-center justify-between">
				<span className="text-[11px] font-mono tracking-widest text-[#05df72]">
					{pageNum} / {totalNum}
				</span>
				<span className="text-[10px] font-mono uppercase tracking-widest text-white/35">
					Role
				</span>
			</div>

			{/* Main typed content */}
			<div className="my-auto py-2">
				<h3
					className={`font-bold text-white tracking-tight leading-tight ${
						compact ? "text-xl mb-2" : "text-2xl lg:text-3xl mb-3"
					}`}
				>
					<FastTypewriter
						text={role.title}
						isActive={isActive}
						speedMs={16}
						charsPerTick={2}
						showCursor={false}
					/>
				</h3>

				<p
					className={`text-white/65 leading-relaxed ${
						compact ? "text-xs mb-3" : "text-sm lg:text-base mb-5"
					}`}
				>
					<FastTypewriter
						text={role.whatIDoSummary}
						isActive={isActive}
						speedMs={12}
						charsPerTick={3}
						showCursor={true}
					/>
				</p>

				{/* Minimal tags */}
				<div className="flex flex-wrap gap-1.5">
					{role.tags.map((tag) => (
						<span
							key={tag}
							className="px-2.5 py-0.5 rounded-full text-[10px] font-mono border border-white/10 bg-white/[0.03] text-white/55"
						>
							{tag}
						</span>
					))}
				</div>
			</div>

			{/* Action button */}
			<div className="pt-1">
				<a
					href={role.actionHref}
					tabIndex={isActive ? 0 : -1}
					className="group inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border border-[#05df72]/40 text-white bg-[#05df72]/10 hover:bg-[#05df72] hover:text-black transition-all duration-300"
				>
					<span>{role.actionLabel}</span>
					<ArrowRight
						size={13}
						className="transition-transform duration-300 group-hover:translate-x-1"
					/>
				</a>
			</div>
		</div>
	);
};

interface IllustrationPageProps {
	role: RoleItem;
	isActive: boolean;
}

const IllustrationPage = ({ role, isActive }: IllustrationPageProps) => (
	<div className="w-full h-full flex flex-col items-center justify-center p-5 lg:p-8 bg-[#090c0a] relative overflow-hidden">
		{/* Subtle radial accent */}
		<div
			className="pointer-events-none absolute inset-0 opacity-40"
			style={{
				background:
					"radial-gradient(circle at 50% 50%, rgba(5,223,114,0.09), transparent 68%)",
			}}
		/>
		<div className="relative z-10 w-full h-full flex items-center justify-center">
			<WhatIDoIllustration type={role.illustration} isActive={isActive} />
		</div>
	</div>
);

interface FlipSheetDesktopProps {
	index: number;
	pageProgress: MotionValue<number>;
	activeIndex: number;
}

const FlipSheetDesktop = ({
	index,
	pageProgress,
	activeIndex,
}: FlipSheetDesktopProps) => {
	const rotateY = useTransform(pageProgress, [index, index + 1], [0, -180], {
		clamp: true,
	});

	const zIndex = useTransform(pageProgress, (p) => {
		const f = Math.min(1, Math.max(0, p - index));
		if (f <= 0) return TOTAL_PAGES - index;
		if (f >= 1) return index + 1;
		return f < 0.5
			? TOTAL_PAGES + (TOTAL_PAGES - index)
			: TOTAL_PAGES + index + 1;
	});

	const currentRole = ROLES[index];
	const nextRole = ROLES[index + 1];
	const currentIsTextLeft = index % 2 === 0;
	const nextIsTextLeft = (index + 1) % 2 === 0;

	return (
		<motion.div
			style={{
				rotateY,
				zIndex,
				transformOrigin: "left center",
				transformStyle: "preserve-3d",
			}}
			className="absolute top-0 left-1/2 w-1/2 h-full"
		>
			{/* Front face: Right page of spread `index` */}
			<div
				style={{ backfaceVisibility: "hidden" }}
				className="absolute inset-0 rounded-r-2xl border border-l-0 border-white/12 overflow-hidden shadow-[12px_16px_40px_rgba(0,0,0,0.55)]"
			>
				{currentIsTextLeft ? (
					<IllustrationPage
						role={currentRole}
						isActive={activeIndex === index}
					/>
				) : (
					<TextPage
						role={currentRole}
						index={index}
						isActive={activeIndex === index}
					/>
				)}
			</div>

			{/* Back face: Left page of spread `index + 1` */}
			<div
				style={{
					backfaceVisibility: "hidden",
					transform: "rotateY(180deg)",
				}}
				className="absolute inset-0 rounded-l-2xl border border-r-0 border-white/12 overflow-hidden shadow-[-12px_16px_40px_rgba(0,0,0,0.55)]"
			>
				{nextIsTextLeft ? (
					<TextPage
						role={nextRole}
						index={index + 1}
						isActive={activeIndex === index + 1}
					/>
				) : (
					<IllustrationPage
						role={nextRole}
						isActive={activeIndex === index + 1}
					/>
				)}
			</div>
		</motion.div>
	);
};

interface FlipSheetMobileProps {
	index: number;
	pageProgress: MotionValue<number>;
	activeIndex: number;
}

const FlipSheetMobile = ({
	index,
	pageProgress,
	activeIndex,
}: FlipSheetMobileProps) => {
	const rotateX = useTransform(pageProgress, [index, index + 1], [0, 180], {
		clamp: true,
	});

	const zIndex = useTransform(pageProgress, (p) => {
		const f = Math.min(1, Math.max(0, p - index));
		if (f <= 0) return TOTAL_PAGES - index;
		if (f >= 1) return index + 1;
		return f < 0.5
			? TOTAL_PAGES + (TOTAL_PAGES - index)
			: TOTAL_PAGES + index + 1;
	});

	const currentRole = ROLES[index];
	const nextRole = ROLES[index + 1];

	return (
		<motion.div
			style={{
				rotateX,
				zIndex,
				transformOrigin: "top center",
				transformStyle: "preserve-3d",
			}}
			className="absolute top-1/2 left-0 w-full h-1/2"
		>
			{/* Front face: Bottom page of spread `index` (Illustration) */}
			<div
				style={{ backfaceVisibility: "hidden" }}
				className="absolute inset-0 rounded-b-2xl border border-t-0 border-white/12 overflow-hidden shadow-[0_14px_35px_rgba(0,0,0,0.6)]"
			>
				<IllustrationPage role={currentRole} isActive={activeIndex === index} />
			</div>

			{/* Back face: Top page of spread `index + 1` (Text) */}
			<div
				style={{
					backfaceVisibility: "hidden",
					transform: "rotateX(180deg)",
				}}
				className="absolute inset-0 rounded-t-2xl border border-b-0 border-white/12 overflow-hidden shadow-[0_-14px_35px_rgba(0,0,0,0.6)]"
			>
				<TextPage
					role={nextRole}
					index={index + 1}
					isActive={activeIndex === index + 1}
					compact
				/>
			</div>
		</motion.div>
	);
};

const WhatIDo = () => {
	const sectionRef = useRef<HTMLElement>(null);
	const [activeIndex, setActiveIndex] = useState(0);
	const [isMobile, setIsMobile] = useState(false);

	useEffect(() => {
		const checkMobile = () => setIsMobile(window.innerWidth < 768);
		checkMobile();
		window.addEventListener("resize", checkMobile);
		return () => window.removeEventListener("resize", checkMobile);
	}, []);

	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start start", "end end"],
	});

	const pageProgress = useTransform(
		scrollYProgress,
		[0.04, 0.96],
		[0, TOTAL_PAGES - 1],
		{ clamp: true },
	);

	useMotionValueEvent(pageProgress, "change", (latest) => {
		const rounded = Math.round(latest);
		setActiveIndex((prev) => (prev === rounded ? prev : rounded));
	});

	const scrollToPage = (targetIndex: number) => {
		if (!sectionRef.current) return;
		const rect = sectionRef.current.getBoundingClientRect();
		const sectionTop = window.scrollY + rect.top;
		const scrollableHeight =
			sectionRef.current.offsetHeight - window.innerHeight;
		const norm =
			TOTAL_PAGES > 1 ? 0.04 + (targetIndex / (TOTAL_PAGES - 1)) * 0.92 : 0;
		window.scrollTo({
			top: sectionTop + scrollableHeight * norm,
			behavior: "smooth",
		});
	};

	const firstIsTextLeft = true; // index 0 % 2 === 0
	const lastIsTextLeft = (TOTAL_PAGES - 1) % 2 === 0;

	return (
		<section
			id="what-i-do"
			ref={sectionRef}
			className="relative bg-[#0a0a0a]"
			style={{ height: `${TOTAL_PAGES * 95}vh` }}
		>
			<div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center px-4 sm:px-8 lg:px-16 overflow-hidden">
				{/* Heading */}
				<div className="text-center mb-5 sm:mb-7">
					<h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
						What I <span className="text-[#05df72]">Do</span>
					</h2>
				</div>

				{/* 3D Flip Book */}
				{isMobile ? (
					/* Mobile: Vertical book (flips bottom-to-top) */
					<div
						className="relative w-full max-w-95 h-122.5 sm:h-130"
						style={{ perspective: "1500px" }}
					>
						{/* Base Top Half: Spread 0 Text */}
						<div className="absolute top-0 left-0 w-full h-1/2 rounded-t-2xl border border-b-0 border-white/12 overflow-hidden z-0">
							<TextPage
								role={ROLES[0]}
								index={0}
								isActive={activeIndex === 0}
								compact
							/>
						</div>

						{/* Base Bottom Half: Last Spread Illustration */}
						<div className="absolute top-1/2 left-0 w-full h-1/2 rounded-b-2xl border border-t-0 border-white/12 overflow-hidden z-0">
							<IllustrationPage
								role={ROLES[TOTAL_PAGES - 1]}
								isActive={activeIndex === TOTAL_PAGES - 1}
							/>
						</div>

						{/* Horizontal Spine */}
						<div
							className="pointer-events-none absolute top-1/2 inset-x-0 h-[2px] -translate-y-1/2 z-50"
							style={{
								background:
									"linear-gradient(90deg, transparent, rgba(5,223,114,0.45), transparent)",
							}}
						/>

						{/* Flipping Sheets */}
						{ROLES.slice(0, -1).map((role, idx) => (
							<FlipSheetMobile
								key={role.id}
								index={idx}
								pageProgress={pageProgress}
								activeIndex={activeIndex}
							/>
						))}
					</div>
				) : (
					/* Desktop / Tablet: Horizontal 2-page book (flips right-to-left) */
					<div
						className="relative w-full max-w-4xl lg:max-w-5xl h-[420px] lg:h-[460px]"
						style={{ perspective: "1900px" }}
					>
						{/* Base Left Page: Spread 0 Left */}
						<div className="absolute top-0 left-0 w-1/2 h-full rounded-l-2xl border border-r-0 border-white/12 overflow-hidden z-0">
							{firstIsTextLeft ? (
								<TextPage
									role={ROLES[0]}
									index={0}
									isActive={activeIndex === 0}
								/>
							) : (
								<IllustrationPage
									role={ROLES[0]}
									isActive={activeIndex === 0}
								/>
							)}
						</div>

						{/* Base Right Page: Last Spread Right */}
						<div className="absolute top-0 left-1/2 w-1/2 h-full rounded-r-2xl border border-l-0 border-white/12 overflow-hidden z-0">
							{lastIsTextLeft ? (
								<IllustrationPage
									role={ROLES[TOTAL_PAGES - 1]}
									isActive={activeIndex === TOTAL_PAGES - 1}
								/>
							) : (
								<TextPage
									role={ROLES[TOTAL_PAGES - 1]}
									index={TOTAL_PAGES - 1}
									isActive={activeIndex === TOTAL_PAGES - 1}
								/>
							)}
						</div>

						{/* Center Spine */}
						<div
							className="pointer-events-none absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 z-50"
							style={{
								background:
									"linear-gradient(180deg, transparent, rgba(5,223,114,0.4), transparent)",
								boxShadow: "0 0 18px rgba(0,0,0,0.9)",
							}}
						/>

						{/* Flipping Sheets */}
						{ROLES.slice(0, -1).map((role, idx) => (
							<FlipSheetDesktop
								key={role.id}
								index={idx}
								pageProgress={pageProgress}
								activeIndex={activeIndex}
							/>
						))}
					</div>
				)}

				{/* Bottom Page Dots & Scroll Hint */}
				<div className="mt-5 sm:mt-7 flex flex-col items-center gap-2.5">
					<div
						className="flex items-center gap-2"
						role="tablist"
						aria-label="Flipbook pages"
					>
						{ROLES.map((role, idx) => {
							const isCurrent = idx === activeIndex;
							return (
								<button
									key={role.id}
									type="button"
									role="tab"
									aria-selected={isCurrent}
									aria-label={`Jump to ${role.title}`}
									onClick={() => scrollToPage(idx)}
									className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
										isCurrent
											? "w-7 bg-[#05df72]"
											: "w-2 bg-white/25 hover:bg-white/45"
									}`}
								/>
							);
						})}
					</div>
				</div>
			</div>
		</section>
	);
};

export default WhatIDo;
