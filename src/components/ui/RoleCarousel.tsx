import { type KeyboardEvent, useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ROLES } from "../../data/roles";
import RoleCard from "./RoleCard";
import CarouselControls from "./CarouselControls";
import PaginationIndicators from "./PaginationIndicators";

interface RoleCarouselProps {
	startAnimation?: boolean;
}

type ViewportSize = "mobile" | "tablet" | "desktop";

const AUTO_ADVANCE_MS = 4500;
const CLICK_COOLDOWN_MS = 380;

const LAYOUT_METRICS: Record<
	ViewportSize,
	{ xOffset: number; rotateDeg: number; sideScale: number }
> = {
	mobile: { xOffset: 42, rotateDeg: 7, sideScale: 0.84 },
	tablet: { xOffset: 76, rotateDeg: 10, sideScale: 0.85 },
	desktop: { xOffset: 106, rotateDeg: 12, sideScale: 0.85 },
};

function getCircularOffset(index: number, activeIndex: number, total: number): number {
	let diff = index - activeIndex;
	const half = Math.floor(total / 2);
	if (diff > half) diff -= total;
	if (diff < -half) diff += total;
	return diff;
}

const RoleCarousel = ({ startAnimation = true }: RoleCarouselProps) => {
	const [activeIndex, setActiveIndex] = useState(0);
	const [isPaused, setIsPaused] = useState(false);
	const [viewport, setViewport] = useState<ViewportSize>("desktop");
	const shouldReduceMotion = useReducedMotion();
	const lastActionTimeRef = useRef(0);

	const total = ROLES.length;

	useEffect(() => {
		const updateViewport = () => {
			const width = window.innerWidth;
			if (width < 640) {
				setViewport("mobile");
			} else if (width < 1024) {
				setViewport("tablet");
			} else {
				setViewport("desktop");
			}
		};

		updateViewport();
		window.addEventListener("resize", updateViewport);
		return () => window.removeEventListener("resize", updateViewport);
	}, []);

	const canTriggerNavigation = useCallback(() => {
		const now = Date.now();
		if (now - lastActionTimeRef.current < CLICK_COOLDOWN_MS) {
			return false;
		}
		lastActionTimeRef.current = now;
		return true;
	}, []);

	const handleNext = useCallback(() => {
		if (!canTriggerNavigation()) return;
		setActiveIndex((prev) => (prev + 1) % total);
	}, [canTriggerNavigation, total]);

	const handlePrev = useCallback(() => {
		if (!canTriggerNavigation()) return;
		setActiveIndex((prev) => (prev - 1 + total) % total);
	}, [canTriggerNavigation, total]);

	const handleSelect = useCallback(
		(index: number) => {
			if (index === activeIndex || !canTriggerNavigation()) return;
			setActiveIndex(index);
		},
		[activeIndex, canTriggerNavigation]
	);

	// Auto-rotate every 4.5s; resets whenever activeIndex changes
	useEffect(() => {
		if (isPaused || shouldReduceMotion || !startAnimation) return;

		const timer = setInterval(() => {
			setActiveIndex((prev) => (prev + 1) % total);
		}, AUTO_ADVANCE_MS);

		return () => clearInterval(timer);
	}, [activeIndex, isPaused, shouldReduceMotion, startAnimation, total]);

	const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
		if (e.key === "ArrowLeft") {
			e.preventDefault();
			handlePrev();
		} else if (e.key === "ArrowRight") {
			e.preventDefault();
			handleNext();
		}
	};

	const metrics = LAYOUT_METRICS[viewport];

	return (
		<motion.div
			initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
			animate={
				startAnimation
					? { opacity: 1, y: 0 }
					: shouldReduceMotion
						? { opacity: 1 }
						: { opacity: 0, y: 24 }
			}
			transition={{ duration: 0.65, delay: 0.25 }}
			className="relative w-full max-w-[340px] sm:max-w-[440px] lg:max-w-[500px] flex flex-col items-center focus:outline-none"
			tabIndex={0}
			onKeyDown={handleKeyDown}
			onMouseEnter={() => setIsPaused(true)}
			onMouseLeave={() => setIsPaused(false)}
			onFocus={() => setIsPaused(true)}
			onBlur={() => setIsPaused(false)}
			aria-roledescription="carousel"
			aria-label="Technical roles showcase"
		>
			{/* Stacked cards stage */}
			<div className="relative w-full h-[330px] sm:h-[365px] lg:h-[395px] flex items-center justify-center">
				<CarouselControls onPrev={handlePrev} onNext={handleNext} />

				{ROLES.map((role, index) => {
					const offset = getCircularOffset(index, activeIndex, total);
					const isActive = offset === 0;
					const isPrev = offset === -1;
					const isNext = offset === 1;
					const isVisibleSide = isPrev || isNext;

					let x = 0;
					let scale = 1;
					let rotate = 0;
					let opacity = 1;
					let zIndex = 30;

					if (isPrev) {
						x = -metrics.xOffset;
						scale = metrics.sideScale;
						rotate = -metrics.rotateDeg;
						opacity = 0.55;
						zIndex = 20;
					} else if (isNext) {
						x = metrics.xOffset;
						scale = metrics.sideScale;
						rotate = metrics.rotateDeg;
						opacity = 0.55;
						zIndex = 20;
					} else if (!isActive) {
						// Hidden background cards: keep opacity 0 and low zIndex so wrapping never flickers
						x = offset < 0 ? -metrics.xOffset * 1.35 : metrics.xOffset * 1.35;
						scale = 0.72;
						rotate = offset < 0 ? -metrics.rotateDeg * 1.3 : metrics.rotateDeg * 1.3;
						opacity = 0;
						zIndex = offset === total / 2 ? 1 : 10;
					}

					return (
						<motion.div
							key={role.id}
							initial={false}
							animate={{
								x,
								scale,
								rotate,
								opacity,
								zIndex,
							}}
							transition={
								shouldReduceMotion
									? { duration: 0.15 }
									: {
											duration: 0.7,
											ease: [0.22, 1, 0.36, 1],
									  }
							}
							onClick={
								isVisibleSide ? () => handleSelect(index) : undefined
							}
							style={{
								transformOrigin: "center center",
							}}
							className={`absolute w-[235px] h-[315px] sm:w-[275px] sm:h-[355px] lg:w-[305px] lg:h-[385px] ${
								isVisibleSide ? "cursor-pointer" : ""
							} ${!isActive && !isVisibleSide ? "pointer-events-none" : ""}`}
						>
							<RoleCard role={role} isActive={isActive} />
						</motion.div>
					);
				})}
			</div>

			{/* Pagination dots */}
			<PaginationIndicators
				total={total}
				activeIndex={activeIndex}
				onSelect={handleSelect}
				roleTitles={ROLES.map((r) => r.title)}
			/>
		</motion.div>
	);
};

export default RoleCarousel;
