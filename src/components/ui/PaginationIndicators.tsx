interface PaginationIndicatorsProps {
	total: number;
	activeIndex: number;
	onSelect: (index: number) => void;
	roleTitles: string[];
}

const PaginationIndicators = ({
	total,
	activeIndex,
	onSelect,
	roleTitles,
}: PaginationIndicatorsProps) => {
	return (
		<div
			className="flex items-center justify-center gap-2 mt-5"
			role="tablist"
			aria-label="Role carousel pagination"
		>
			{Array.from({ length: total }, (_, idx) => {
				const isActive = idx === activeIndex;
				return (
					<button
						key={roleTitles[idx] ?? idx}
						type="button"
						role="tab"
						aria-selected={isActive}
						aria-label={`Show ${roleTitles[idx] ?? `role ${idx + 1}`}`}
						onClick={() => onSelect(idx)}
						className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#05df72] ${
							isActive
								? "w-6 bg-[#05df72]"
								: "w-2 bg-white/25 hover:bg-white/50"
						}`}
					/>
				);
			})}
		</div>
	);
};

export default PaginationIndicators;
