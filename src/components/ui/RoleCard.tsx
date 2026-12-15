import { type MouseEvent, useRef, useState } from "react";
import {
	motion,
	useMotionTemplate,
	useMotionValue,
	useReducedMotion,
	useSpring,
	useTransform,
} from "framer-motion";
import {
	ArrowRight,
	Code2,
	Layers,
	Server,
	Shield,
	Smartphone,
	Terminal,
} from "lucide-react";
import type { RoleIllustrationType, RoleItem } from "../../data/roles";
import RoleIllustration from "./RoleIllustration";

interface RoleCardProps {
	role: RoleItem;
	isActive: boolean;
}

const ROLE_ICONS: Record<RoleIllustrationType, typeof Shield> = {
	cybersecurity: Shield,
	mobile: Smartphone,
	frontend: Code2,
	backend: Server,
	fullstack: Layers,
	software: Terminal,
};

const RoleCard = ({ role, isActive }: RoleCardProps) => {
	const Icon = ROLE_ICONS[role.illustration];
	const cardRef = useRef<HTMLDivElement>(null);
	const [isHovered, setIsHovered] = useState(false);
	const shouldReduceMotion = useReducedMotion();

	// Normalized mouse coordinates (-0.5 to 0.5) for subtle 3D tilt
	const normX = useMotionValue(0);
	const normY = useMotionValue(0);
	// Pixel coordinates for fluid cursor-tracking spotlight
	const mouseX = useMotionValue(150);
	const mouseY = useMotionValue(220);

	const smoothX = useSpring(normX, { stiffness: 220, damping: 24 });
	const smoothY = useSpring(normY, { stiffness: 220, damping: 24 });
	const smoothMouseX = useSpring(mouseX, { stiffness: 260, damping: 28 });
	const smoothMouseY = useSpring(mouseY, { stiffness: 260, damping: 28 });

	const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
	const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);

	const spotlightBg = useMotionTemplate`radial-gradient(240px circle at ${smoothMouseX}px ${smoothMouseY}px, rgba(5, 223, 114, 0.28), transparent 72%)`;

	const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
		if (!isActive || shouldReduceMotion || !cardRef.current) return;
		const rect = cardRef.current.getBoundingClientRect();
		const px = e.clientX - rect.left;
		const py = e.clientY - rect.top;

		mouseX.set(px);
		mouseY.set(py);
		normX.set(px / rect.width - 0.5);
		normY.set(py / rect.height - 0.5);
	};

	const handleMouseEnter = () => {
		if (!isActive) return;
		setIsHovered(true);
	};

	const handleMouseLeave = () => {
		setIsHovered(false);
		normX.set(0);
		normY.set(0);
	};

	return (
		<motion.div
			ref={cardRef}
			onMouseMove={handleMouseMove}
			onMouseEnter={handleMouseEnter}
			onMouseLeave={handleMouseLeave}
			style={
				isActive && !shouldReduceMotion
					? {
							rotateX,
							rotateY,
							transformPerspective: 900,
					  }
					: undefined
			}
			whileHover={
				isActive && !shouldReduceMotion ? { y: -4 } : undefined
			}
			transition={{ duration: 0.25, ease: "easeOut" }}
			className={`relative w-full h-full rounded-4xl p-5 sm:p-6 flex flex-col justify-between overflow-hidden backdrop-blur-md transition-colors duration-500 select-none ${
				isActive
					? "bg-[#070a08]/95 border border-[#05df72]/45 hover:border-[#05df72]/75 shadow-[0_24px_60px_rgba(0,0,0,0.8),0_0_32px_rgba(5,223,114,0.12)]"
					: "bg-[#0a0d0b]/85 border border-white/40 shadow-[0_16px_40px_rgba(0,0,0,0.6)]"
			}`}
		>
			{/* Fluid animated background blobs (active card) */}
			{isActive && (
				<div
					className="pointer-events-none absolute inset-0 overflow-hidden rounded-4xl"
					aria-hidden="true"
				>
					<motion.div
						animate={
							shouldReduceMotion
								? undefined
								: {
										x: ["-15%", "20%", "-5%", "-15%"],
										y: ["10%", "-15%", "20%", "10%"],
										scale: [1, 1.18, 0.94, 1],
								  }
						}
						transition={{
							duration: 9,
							repeat: Infinity,
							ease: "easeInOut",
						}}
						className="absolute -bottom-16 -left-12 w-56 h-56 rounded-full blur-3xl opacity-45"
						style={{ background: "rgba(5, 223, 114, 0.35)" }}
					/>
					<motion.div
						animate={
							shouldReduceMotion
								? undefined
								: {
										x: ["15%", "-20%", "10%", "15%"],
										y: ["-10%", "18%", "-15%", "-10%"],
										scale: [1.05, 0.9, 1.15, 1.05],
								  }
						}
						transition={{
							duration: 11,
							repeat: Infinity,
							ease: "easeInOut",
						}}
						className="absolute -bottom-12 -right-10 w-52 h-52 rounded-full blur-3xl opacity-40"
						style={{ background: "rgba(5, 223, 114, 0.28)" }}
					/>
				</div>
			)}

			{/* Mouse-tracking spotlight overlay */}
			{isActive && !shouldReduceMotion && (
				<motion.div
					className="pointer-events-none absolute inset-0 rounded-4xl transition-opacity duration-300"
					style={{
						background: spotlightBg,
						opacity: isHovered ? 1 : 0,
					}}
					aria-hidden="true"
				/>
			)}

			{/* Header */}
			<div className="relative z-10 flex items-start gap-3">
				<div
					className={`shrink-0 w-9 h-9 rounded-xl flex items-center justify-center border transition-all duration-300 ${
						isActive
							? "bg-[#05df72]/12 border-[#05df72]/35 text-[#05df72]"
							: "bg-white/5 border-white/10 text-white/60"
					} ${isHovered && isActive ? "scale-105 border-[#05df72]/60 bg-[#05df72]/20" : ""}`}
				>
					<Icon size={17} strokeWidth={2} />
				</div>
				<div className="min-w-0">
					<h3 className="text-base sm:text-lg font-bold text-white leading-tight tracking-tight">
						{role.title}
					</h3>
					<p className="text-xs sm:text-sm text-white/55 mt-1 leading-snug">
						{role.description}
					</p>
				</div>
			</div>

			{/* Main Illustration */}
			<motion.div
				animate={
					isActive && isHovered && !shouldReduceMotion
						? { scale: 1.04, y: -2 }
						: { scale: 1, y: 0 }
				}
				transition={{ duration: 0.3, ease: "easeOut" }}
				className="relative z-10 flex-1 flex items-center justify-center py-3 sm:py-4"
			>
				<RoleIllustration type={role.illustration} isActive={isActive} />
			</motion.div>

			{/* Footer Action */}
			<div className="relative z-10 flex items-center justify-between gap-2 pt-1">
				<motion.a
					href={role.actionHref}
					tabIndex={isActive ? 0 : -1}
					aria-hidden={!isActive}
					whileHover={
						isActive && !shouldReduceMotion
							? { scale: 1.02 }
							: undefined
					}
					whileTap={
						isActive && !shouldReduceMotion
							? { scale: 0.98 }
							: undefined
					}
					className={`group/btn relative overflow-hidden mx-auto flex w-full items-center justify-between px-5 py-3.5 rounded-full text-xs font-semibold transition-all duration-300 ${
						isActive
							? "text-black bg-white hover:bg-[#05df72] hover:shadow-[0_0_24px_rgba(5,223,114,0.4)]"
							: "bg-transparent border border-white/10 text-white/45 pointer-events-none"
					}`}
				>
					<span className="relative z-10">{role.actionLabel}</span>
					<span
						className={`relative z-10 inline-flex items-center justify-center w-6 h-6 rounded-full transition-transform duration-300 ${
							isActive
								? "bg-black text-white group-hover/btn:translate-x-1"
								: "text-white/45"
						}`}
					>
						<ArrowRight size={13} />
					</span>
				</motion.a>
			</div>
		</motion.div>
	);
};

export default RoleCard;
