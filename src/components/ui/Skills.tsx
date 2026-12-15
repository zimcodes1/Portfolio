import { useEffect, useRef, useState } from "react";
import {
	AnimatePresence,
	motion,
	useMotionValueEvent,
	useReducedMotion,
	useScroll,
	useTransform,
} from "framer-motion";
import { ArrowUpRight, ChevronDown, Lock, X } from "lucide-react";
import {
	skillCategories,
	type SkillCategory,
	type SkillItem,
} from "../../utils/dataStore";

const TOTAL_TABS = skillCategories.length;

interface SelectedSkillState {
	skill: SkillItem;
	category: SkillCategory;
}

const Skills = () => {
	const sectionRef = useRef<HTMLElement>(null);
	const [activeIndex, setActiveIndex] = useState(0);
	const [selected, setSelected] = useState<SelectedSkillState | null>(null);
	const reduceMotion = useReducedMotion();

	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start start", "end end"],
	});

	const tabProgress = useTransform(
		scrollYProgress,
		[0.04, 0.96],
		[0, TOTAL_TABS - 1],
		{ clamp: true },
	);

	const lineProgress = useTransform(scrollYProgress, [0.04, 0.96], [0, 1], {
		clamp: true,
	});

	useMotionValueEvent(tabProgress, "change", (latest) => {
		const rounded = Math.round(latest);
		setActiveIndex((prev) => (prev === rounded ? prev : rounded));
	});

	// Close modal on Escape key
	useEffect(() => {
		if (!selected) return;
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") setSelected(null);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [selected]);

	const scrollToTab = (targetIndex: number) => {
		if (!sectionRef.current) return;
		const rect = sectionRef.current.getBoundingClientRect();
		const sectionTop = window.scrollY + rect.top;
		const scrollableHeight =
			sectionRef.current.offsetHeight - window.innerHeight;
		const norm =
			TOTAL_TABS > 1 ? 0.04 + (targetIndex / (TOTAL_TABS - 1)) * 0.92 : 0;
		window.scrollTo({
			top: sectionTop + scrollableHeight * norm,
			behavior: "smooth",
		});
	};

	const activeCategory = skillCategories[activeIndex] ?? skillCategories[0];

	return (
		<section
			id="skills"
			ref={sectionRef}
			className="relative bg-[#111111]"
			style={{ height: `${TOTAL_TABS * 90}vh` }}
		>
			<div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-10 overflow-hidden">
				{/* Section Heading */}
				<div className="text-center mb-5 sm:mb-7">
					<p className="text-[11px] font-mono tracking-widest text-white/35 uppercase mb-1.5">
						What I work with
					</p>
					<h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
						My <span className="text-[#05df72]">Skills</span>
					</h2>
				</div>

				{/* Mac-style Browser Window */}
				<div className="w-full max-w-4xl rounded-2xl sm:rounded-3xl border border-white/12 bg-[#0a0c0b]/95 backdrop-blur-xl shadow-[0_30px_80px_rgba(0,0,0,0.75)] overflow-hidden">
					{/* macOS Window Top Bar */}
					<div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-white/8 bg-[#0e110f]">
						{/* Traffic lights */}
						<div className="flex items-center gap-2 shrink-0">
							<span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]/85" />
							<span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]/85" />
							<span className="w-2.5 h-2.5 rounded-full bg-[#28c840]/85" />
						</div>

						{/* Address bar */}
						<div className="mx-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/8 text-[11px] font-mono text-white/55 max-w-[240px] sm:max-w-xs truncate">
							<Lock size={10} className="text-[#05df72] shrink-0" />
							<span className="truncate">
								azimeh.dev/skills/{activeCategory.id}
							</span>
						</div>

						{/* Tab counter */}
						<span className="text-[11px] font-mono text-white/40 shrink-0">
							{String(activeIndex + 1).padStart(2, "0")} /{" "}
							{String(TOTAL_TABS).padStart(2, "0")}
						</span>
					</div>

					{/* Line-Linked Tabs + Scroll Progress Bar */}
					<div className="relative border-b border-white/8 bg-[#0c0f0d] px-3 sm:px-5 pt-3 pb-3.5">
						<div className="relative flex items-center justify-between gap-1 sm:gap-2 overflow-x-auto no-scrollbar">
							{skillCategories.map((category, idx) => {
								const isActive = idx === activeIndex;
								const isPassed = idx <= activeIndex;

								return (
									<button
										key={category.id}
										type="button"
										onClick={() => scrollToTab(idx)}
										className={`relative z-10 flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-300 cursor-pointer ${
											isActive
												? "bg-[#05df72]/15 text-[#05df72] border border-[#05df72]/40"
												: isPassed
													? "bg-white/[0.04] text-white/80 border border-white/10 hover:border-white/25"
													: "bg-transparent text-white/40 border border-transparent hover:text-white/70"
										}`}
									>
										<span
											className={isActive ? "text-[#05df72]" : "text-current"}
										>
											{category.icon}
										</span>
										<span className="hidden sm:inline">
											{category.shortTitle}
										</span>
									</button>
								);
							})}
						</div>

						{/* Continuous Line-Linked Progress Track */}
						<div className="relative mt-3 h-[2px] w-full rounded-full bg-white/10 overflow-hidden">
							<motion.div
								className="absolute inset-y-0 left-0 w-full rounded-full bg-[#05df72]"
								style={{
									scaleX: lineProgress,
									transformOrigin: "left center",
								}}
							/>
						</div>
					</div>

					{/* Browser Viewport Content */}
					<div className="p-5 sm:p-8 min-h-[300px] sm:min-h-[330px] flex flex-col justify-between">
						<AnimatePresence mode="wait">
							<motion.div
								key={activeCategory.id}
								initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
								animate={{ opacity: 1, y: 0 }}
								exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
								transition={{
									duration: 0.28,
									ease: [0.22, 1, 0.36, 1],
								}}
								className="flex flex-col gap-5"
							>
								{/* Tab Header */}
								<div className="flex items-center justify-between gap-2">
									<div className="flex items-center gap-2.5">
										<span className="p-2 rounded-xl bg-[#05df72]/12 text-[#05df72] border border-[#05df72]/25">
											{activeCategory.icon}
										</span>
										<h3 className="text-base sm:text-lg font-semibold text-white tracking-tight">
											{activeCategory.title}
										</h3>
									</div>
									<span className="text-[11px] font-mono text-white/35 hidden sm:inline">
										Click any skill for details
									</span>
								</div>

								{/* Skills Grid — Icons & Names Only */}
								<div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
									{activeCategory.skills.map((skill, sIdx) => (
										<motion.button
											key={skill.name}
											type="button"
											onClick={() =>
												setSelected({
													skill,
													category: activeCategory,
												})
											}
											initial={
												reduceMotion
													? { opacity: 1 }
													: { opacity: 0, scale: 0.95, y: 10 }
											}
											animate={{ opacity: 1, scale: 1, y: 0 }}
											transition={{
												duration: 0.25,
												delay: reduceMotion ? 0 : sIdx * 0.04,
											}}
											whileHover={reduceMotion ? undefined : { y: -3 }}
											whileTap={reduceMotion ? undefined : { scale: 0.98 }}
											className="group relative flex items-center gap-3 rounded-xl p-3.5 sm:p-4 border border-white/8 bg-white/[0.03] hover:bg-[#05df72]/[0.06] hover:border-[#05df72]/45 transition-colors duration-200 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#05df72]"
										>
											<div className="w-9 h-9 rounded-lg bg-white/[0.04] border-white/8 flex items-center justify-center shrink-0 p-1.5 group-hover:border-[#05df72]/30 transition-colors">
												<img
													src={skill.img}
													alt={skill.name}
													className={`w-full h-full object-contain ${
														skill.invertOnDark ? "invert brightness-110" : ""
													}`}
													loading="lazy"
													onError={(e) => {
														(e.target as HTMLImageElement).style.display =
															"none";
													}}
												/>
											</div>

											<span className="text-xs sm:text-sm font-medium text-white/90 group-hover:text-white leading-tight truncate">
												{skill.name}
											</span>

											<ArrowUpRight
												size={14}
												className="ml-auto shrink-0 text-white/20 group-hover:text-[#05df72] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
											/>
										</motion.button>
									))}
								</div>
							</motion.div>
						</AnimatePresence>
					</div>
				</div>

				{/* Scroll hint */}
				<div className="mt-5 flex items-center gap-1.5 text-[11px] font-mono text-white/35">
					<span>
						{activeIndex < TOTAL_TABS - 1
							? "Scroll to switch tabs"
							: "Keep scrolling to continue"}
					</span>
					<ChevronDown size={12} className="text-[#05df72]/70 animate-bounce" />
				</div>
			</div>

			{/* Animated Skill Detail Modal */}
			<AnimatePresence>
				{selected && (
					<motion.div
						key="skill-modal-backdrop"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.2 }}
						onClick={() => setSelected(null)}
						className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
						role="dialog"
						aria-modal="true"
						aria-labelledby="skill-modal-title"
					>
						<motion.div
							key="skill-modal-card"
							initial={
								reduceMotion
									? { opacity: 0 }
									: { opacity: 0, scale: 0.92, y: 16 }
							}
							animate={{ opacity: 1, scale: 1, y: 0 }}
							exit={
								reduceMotion
									? { opacity: 0 }
									: { opacity: 0, scale: 0.94, y: 12 }
							}
							transition={{
								duration: 0.26,
								ease: [0.22, 1, 0.36, 1],
							}}
							onClick={(e) => e.stopPropagation()}
							className="relative w-full max-w-md rounded-2xl border border-[#05df72]/30 bg-[#0b0e0c] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.85),0_0_32px_rgba(5,223,114,0.1)]"
						>
							{/* Top accent */}
							<div
								className="pointer-events-none absolute inset-x-8 top-0 h-px"
								style={{
									background:
										"linear-gradient(90deg, transparent, rgba(5,223,114,0.55), transparent)",
								}}
							/>

							{/* Modal Header */}
							<div className="flex items-start justify-between gap-4 mb-5">
								<div className="flex items-center gap-3.5">
									<div className="w-12 h-12 rounded-xl bg-[#05df72]/10 flex items-center justify-center p-2.5 shrink-0">
										<img
											src={selected.skill.img}
											alt={selected.skill.name}
											className={`w-full h-full object-contain ${
												selected.skill.invertOnDark
													? "invert brightness-110"
													: ""
											}`}
										/>
									</div>
									<div>
										<span className="text-[10px] font-mono uppercase tracking-widest text-[#05df72]">
											{selected.category.title}
										</span>
										<h3
											id="skill-modal-title"
											className="text-xl font-bold text-white tracking-tight"
										>
											{selected.skill.name}
										</h3>
									</div>
								</div>

								<button
									type="button"
									onClick={() => setSelected(null)}
									aria-label="Close skill details"
									className="p-1.5 rounded-lg border border-white/10 text-white/50 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
								>
									<X size={16} />
								</button>
							</div>

							{/* Description & How I Use It */}
							<div className="space-y-4">
								<div>
									<p className="text-[11px] font-mono uppercase tracking-wider text-white/35 mb-1">
										Overview
									</p>
									<p className="text-sm text-white/75 leading-relaxed">
										{selected.skill.summary}
									</p>
								</div>

								<div>
									<p className="text-[11px] font-mono uppercase tracking-wider text-[#05df72]/80 mb-1">
										How I Use It
									</p>
									<p className="text-sm text-white/85 leading-relaxed">
										{selected.skill.howIUseIt}
									</p>
								</div>

								{/* Highlights */}
								<div className="pt-1 flex flex-wrap gap-1.5">
									{selected.skill.highlights.map((tag) => (
										<span
											key={tag}
											className="px-2.5 py-1 rounded-full text-[11px] font-mono border border-[#05df72]/25 bg-[#05df72]/8 text-[#05df72]"
										>
											{tag}
										</span>
									))}
								</div>
							</div>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</section>
	);
};

export default Skills;
