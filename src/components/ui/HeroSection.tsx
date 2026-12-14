import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedBackground from "./AnimatedBackground";
import RoleCarousel from "./RoleCarousel";

interface HeroSectionProps {
	startAnimation?: boolean;
}

const HeroSection = ({ startAnimation = true }: HeroSectionProps) => {
	const containerRef = useRef<HTMLDivElement>(null);

	return (
		<section
			ref={containerRef}
			id="home"
			className="relative min-h-screen px-6 sm:px-12 lg:px-20 xl:px-30 py-24 lg:py-0 flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-12 lg:gap-8 overflow-hidden bg-[#0a0a0a]"
		>
			<AnimatedBackground startAnimation={startAnimation} />

			<div className="relative z-10 w-full lg:w-fit max-lg:text-center max-sm:px-2 shrink-0">
				{/* Name */}
				<motion.h1
					initial={{ opacity: 0, y: 20 }}
					animate={
						startAnimation ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
					}
					transition={{ duration: 0.6, delay: 0.1 }}
					className="text-5xl sm:text-6xl md:text-7xl lg:text-[6em] font-black tracking-tight text-white mb-4"
				>
					Azimeh
					<span className="font-black" style={{ color: "#05df72" }}>
						.
					</span>
				</motion.h1>

				{/* Role */}
				<motion.p
					initial={{ opacity: 0, y: 20 }}
					animate={
						startAnimation ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
					}
					transition={{ duration: 0.6, delay: 0.2 }}
					className="text-lg sm:text-2xl font-extrabold text-white/80 mb-6 tracking-wide"
				>
					Software Developer & Problem Solver
				</motion.p>

				{/* Divider */}
				<motion.div
					initial={{ scaleX: 0 }}
					animate={startAnimation ? { scaleX: 1 } : { scaleX: 0 }}
					transition={{ duration: 0.6, delay: 0.3 }}
					className="max-lg:mx-auto mb-8 h-px w-24"
					style={{ background: "#05df72" }}
				/>

				{/* CTAs */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={
						startAnimation ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
					}
					transition={{ duration: 0.6, delay: 0.45 }}
					className="flex flex-col sm:flex-row gap-4 max-lg:justify-center mb-8 lg:mb-14"
				>
					<a
						href="#projects"
						className="px-8 py-4 rounded-4xl font-bold text-sm text-black transition-all duration-300 hover:opacity-90 hover:scale-105"
						style={{ background: "#05df72" }}
					>
						View Projects
					</a>
					<a
						href="/resume.pdf"
						download="Azimeh_Resume.pdf"
						className="px-6 pr-2 py-2 flex justify-between rounded-4xl text-sm text-black font-extrabold bg-white transition-all duration-300 hover:scale-105 items-center gap-2"
					>
						<span>Download Resume </span>
						<span className="p-2 rounded-full bg-black text-white">
							<ArrowDown size={15} />
						</span>
					</a>
				</motion.div>
			</div>
			<div className="relative z-10 w-full lg:flex-1 flex items-center justify-center lg:justify-end">
				<RoleCarousel startAnimation={startAnimation} />
			</div>
		</section>
	);
};

export default HeroSection;
