import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedBackground from "./AnimatedBackground";

interface HeroSectionProps {
	startAnimation?: boolean;
}

const HeroSection = ({ startAnimation = true }: HeroSectionProps) => {
	const containerRef = useRef<HTMLDivElement>(null);

	return (
		<section
			ref={containerRef}
			id="home"
			className="relative min-h-screen sm:px-30 flex items-center justify-between overflow-hidden bg-[#0a0a0a]"
		>
			<AnimatedBackground startAnimation={startAnimation} />

			<div className="relative w-fit max-sm:px-4">
				{/* Name */}
				<motion.h1
					initial={{ opacity: 0, y: 20 }}
					animate={startAnimation ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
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
					animate={startAnimation ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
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
					className="max-sm:mx-auto mb-8 h-px w-24"
					style={{ background: "#05df72" }}
				/>

				{/* CTAs */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={startAnimation ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
					transition={{ duration: 0.6, delay: 0.45 }}
					className="flex flex-col sm:flex-row gap-4 max-sm:justify-center mb-14"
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
			{/* TODO: Create dynamic animated circular element that cycles around my titles (animatedly) with different colors and icons  */}
			<div></div>
		</section>
	);
};

export default HeroSection;
