import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselControlsProps {
	onPrev: () => void;
	onNext: () => void;
}

const CarouselControls = ({ onPrev, onNext }: CarouselControlsProps) => {
	return (
		<>
			<button
				type="button"
				onClick={onPrev}
				aria-label="Previous role"
				className="absolute left-0 sm:-left-4 top-1/2 -translate-y-1/2 z-40 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0d110f]/85 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-all duration-200 hover:border-[#05df72]/70 hover:text-[#05df72] hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#05df72] cursor-pointer"
			>
				<ChevronLeft size={18} />
			</button>

			<button
				type="button"
				onClick={onNext}
				aria-label="Next role"
				className="absolute right-0 sm:-right-4 top-1/2 -translate-y-1/2 z-40 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0d110f]/85 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-all duration-200 hover:border-[#05df72]/70 hover:text-[#05df72] hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#05df72] cursor-pointer"
			>
				<ChevronRight size={18} />
			</button>
		</>
	);
};

export default CarouselControls;
