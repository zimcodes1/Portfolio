import { type MouseEvent, useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { navLinks, socialLinks } from "../../utils/dataStore";

const TOTAL_BARS = 24;

// Deterministic varied heights across the full width (14% - 46%)
const BASE_HEIGHTS = [
	32, 18, 42, 24, 38, 15, 45, 28, 20, 36, 44, 16, 30, 41, 22, 35, 19, 46, 26,
	39, 17, 33, 25, 40,
];

interface HoverState {
	barIndex: number;
	heightPct: number;
}

const Footer = () => {
	const footerRef = useRef<HTMLElement>(null);
	const isInView = useInView(footerRef, { once: true, amount: 0.2 });
	const reduceMotion = useReducedMotion();
	const [hover, setHover] = useState<HoverState | null>(null);

	const bars = useMemo(
		() =>
			Array.from({ length: TOTAL_BARS }, (_, i) => ({
				index: i,
				baseHeightPct: BASE_HEIGHTS[i % BASE_HEIGHTS.length],
				delay: (i % 6) * 0.05 + Math.floor(i / 6) * 0.03,
			})),
		[],
	);

	const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
		if (!footerRef.current) return;
		const rect = footerRef.current.getBoundingClientRect();
		const px = e.clientX - rect.left;
		const py = e.clientY - rect.top;

		const barIndex = Math.min(
			TOTAL_BARS - 1,
			Math.max(0, Math.floor((px / rect.width) * TOTAL_BARS)),
		);
		// Height measured from bottom of the footer up to cursor Y position
		const fromBottomPct = ((rect.height - py) / rect.height) * 100;
		const heightPct = Math.min(100, Math.max(8, fromBottomPct));

		setHover((prev) =>
			prev &&
			prev.barIndex === barIndex &&
			Math.abs(prev.heightPct - heightPct) < 0.8
				? prev
				: { barIndex, heightPct },
		);
	};

	const handleMouseLeave = () => {
		setHover(null);
	};

	return (
		<footer
			ref={footerRef}
			onMouseMove={handleMouseMove}
			onMouseLeave={handleMouseLeave}
			className="relative overflow-hidden bg-[#0a0a0a] border-t border-white/[0.06]"
		>
			{/* Interactive Falling Green-Gradient Bars */}
			<div
				className="pointer-events-none absolute inset-0 flex items-end"
				aria-hidden="true"
			>
				{bars.map((bar) => {
					const isHovered = hover?.barIndex === bar.index;
					const targetHeight = isHovered ? hover.heightPct : bar.baseHeightPct;

					return (
						<div key={bar.index} className="flex-1 h-full flex items-end">
							<motion.div
								initial={
									reduceMotion
										? { y: 0, opacity: 1 }
										: { y: "-100%", opacity: 0 }
								}
								animate={
									isInView || reduceMotion
										? { y: 0, opacity: 1 }
										: { y: "-100%", opacity: 0 }
								}
								transition={{
									duration: reduceMotion ? 0 : 0.85,
									delay: reduceMotion ? 0 : bar.delay,
									ease: [0.22, 1, 0.36, 1],
								}}
								className="w-full transition-[height,background,border-color] duration-200 ease-out"
								style={{
									height: `${targetHeight}%`,
									background: isHovered
										? "rgba(5, 223, 114, 0.2)"
										: "linear-gradient(to top, rgba(5, 223, 114, 0.28) 0%, rgba(5, 223, 114, 0.1) 55%, rgba(5, 223, 114, 0) 100%)",
									borderTop: isHovered
										? "1px solid rgba(5, 223, 114, 0.55)"
										: "1px solid transparent",
								}}
							/>
						</div>
					);
				})}
			</div>

			{/* Subtle Grid Overlay */}
			<div
				className="pointer-events-none absolute inset-0 opacity-[0.1]"
				style={{
					backgroundImage: `
						linear-gradient(rgb(5,223,114) 1px, transparent 1px),
						linear-gradient(90deg, rgb(5,223,114) 1px, transparent 1px)
					`,
					backgroundSize: "60px 60px",
				}}
				aria-hidden="true"
			/>

			{/* Foreground Content */}
			<div className="relative z-10 max-w-6xl mx-auto px-6 pt-14 pb-10 flex flex-col gap-10">
				{/* Above: Brand, Quick Links, Connect */}
				<motion.div
					initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.2 }}
					transition={{ duration: 0.5 }}
					className="grid sm:grid-cols-3 gap-10"
				></motion.div>

				{/* Middle: Full-width Bold Name */}
				<motion.div
					initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.2 }}
					transition={{ duration: 0.6, delay: 0.1 }}
					className="w-full py-2 select-none"
				>
					<h2 className="w-full text-center font-black uppercase tracking-tighter leading-[0.88] text-[clamp(2.1rem,8.6vw,7.6rem)] text-white/90 whitespace-nowrap">
						AZIMEH <span className="text-[#05df72]">NASARA</span>
					</h2>
				</motion.div>

				{/* Below: Bottom Bar */}
				<div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-6 border-t border-white/[0.08]">
					<p className="text-white/35 text-xs">
						© {new Date().getFullYear()} Azimeh Obadiah Nasara. All rights
						reserved.
					</p>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
