import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface PreloaderProps {
	onComplete: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
	const [isVisible, setIsVisible] = useState(true);

	useEffect(() => {
		const timer = setTimeout(() => {
			setIsVisible(false);
		}, 1600);

		return () => clearTimeout(timer);
	}, []);

	return (
		<AnimatePresence onExitComplete={onComplete}>
			{isVisible && (
				<motion.div
					key="preloader"
					initial={{ opacity: 1 }}
					exit={{
						y: "-100%",
						transition: {
							duration: 0.7,
							ease: [0.76, 0, 0.24, 1],
						},
					}}
					className="fixed inset-0 z-50 flex items-center justify-center bg-[#05df72] select-none overflow-hidden"
				>
					<motion.div
						initial={{ scale: 0.75, opacity: 0 }}
						animate={{
							scale: [0.75, 1.05, 1],
							opacity: 1,
						}}
						transition={{
							duration: 0.65,
							ease: [0.22, 1, 0.36, 1],
						}}
						className="flex items-center justify-center px-6"
					>
						<motion.img
							src="/images/logo_black.png"
							alt="Azimeh Logo"
							animate={{
								y: [0, -10, 0],
								rotate: [0, -2, 2, 0],
								scaleY: [1, 1, 0.92, 1, 1],
							}}
							transition={{
								duration: 1.4,
								repeat: Infinity,
								ease: "easeInOut",
							}}
							className="w-64 sm:w-80 md:w-96 lg:w-[28rem] h-auto object-contain pointer-events-none"
						/>
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	);
};

export default Preloader;
