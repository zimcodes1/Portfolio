import type { RoleIllustrationType } from "../../data/roles";

interface RoleIllustrationProps {
	type: RoleIllustrationType;
	isActive?: boolean;
}

const RoleIllustration = ({ type, isActive = false }: RoleIllustrationProps) => {
	const strokeAccent = "#05df72";
	const strokeMuted = isActive ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.45)";
	const fillDark = "rgba(10, 14, 12, 0.9)";
	const fillGreenTint = "rgba(5, 223, 114, 0.1)";

	switch (type) {
		case "cybersecurity":
			return (
				<svg
					viewBox="0 0 160 120"
					className="w-full h-full max-w-[160px] max-h-[120px]"
					fill="none"
					aria-hidden="true"
				>
					{/* Outer shield */}
					<path
						d="M80 12L126 28V58C126 86 106 103 80 112C54 103 34 86 34 58V28L80 12Z"
						fill={fillDark}
						stroke={strokeAccent}
						strokeWidth="2"
					/>
					{/* Inner shield */}
					<path
						d="M80 22L116 35V58C116 80 100 94 80 102C60 94 44 80 44 58V35L80 22Z"
						fill={fillGreenTint}
						stroke="rgba(5, 223, 114, 0.35)"
						strokeWidth="1.2"
					/>
					{/* Lock shackle */}
					<path
						d="M69 56V48C69 41.9249 73.9249 37 80 37C86.0751 37 91 41.9249 91 48V56"
						stroke={strokeMuted}
						strokeWidth="2.2"
						strokeLinecap="round"
					/>
					{/* Lock body */}
					<rect
						x="64"
						y="56"
						width="32"
						height="24"
						rx="5"
						fill={fillDark}
						stroke={strokeAccent}
						strokeWidth="1.8"
					/>
					<circle cx="80" cy="67" r="3" fill={strokeAccent} />
					<path d="M80 70V74" stroke={strokeAccent} strokeWidth="2" strokeLinecap="round" />
				</svg>
			);

		case "mobile":
			return (
				<svg
					viewBox="0 0 160 120"
					className="w-full h-full max-w-[160px] max-h-[120px]"
					fill="none"
					aria-hidden="true"
				>
					{/* Phone chassis */}
					<rect
						x="52"
						y="10"
						width="56"
						height="100"
						rx="11"
						fill={fillDark}
						stroke={strokeMuted}
						strokeWidth="2"
					/>
					{/* Screen */}
					<rect
						x="58"
						y="20"
						width="44"
						height="78"
						rx="5"
						fill={fillGreenTint}
						stroke="rgba(5, 223, 114, 0.3)"
						strokeWidth="1"
					/>
					{/* Notch */}
					<rect x="71" y="14" width="18" height="3" rx="1.5" fill="rgba(255,255,255,0.35)" />
					{/* Minimal UI cards inside screen */}
					<rect
						x="63"
						y="28"
						width="34"
						height="16"
						rx="3"
						fill={fillDark}
						stroke={strokeAccent}
						strokeWidth="1.4"
					/>
					<circle cx="70" cy="36" r="3" fill={strokeAccent} />
					<path d="M77 34H91M77 38H87" stroke={strokeMuted} strokeWidth="1.5" strokeLinecap="round" />
					<rect x="63" y="50" width="15" height="20" rx="3" fill={fillDark} stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
					<rect x="82" y="50" width="15" height="20" rx="3" fill={fillDark} stroke="rgba(5, 223, 114, 0.45)" strokeWidth="1.2" />
					{/* Bottom bar */}
					<rect x="63" y="77" width="34" height="12" rx="3" fill={fillDark} stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
					<circle cx="80" cy="83" r="2.2" fill={strokeAccent} />
					{/* Home indicator */}
					<rect x="72" y="102" width="16" height="2.5" rx="1.25" fill={strokeAccent} />
				</svg>
			);

		case "frontend":
			return (
				<svg
					viewBox="0 0 160 120"
					className="w-full h-full max-w-[160px] max-h-[120px]"
					fill="none"
					aria-hidden="true"
				>
					{/* Browser window */}
					<rect
						x="20"
						y="18"
						width="120"
						height="84"
						rx="10"
						fill={fillDark}
						stroke={strokeMuted}
						strokeWidth="2"
					/>
					{/* Top bar */}
					<path d="M20 36H140" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
					<circle cx="32" cy="27" r="2.5" fill={strokeAccent} />
					<circle cx="41" cy="27" r="2.5" fill="rgba(255,255,255,0.35)" />
					<circle cx="50" cy="27" r="2.5" fill="rgba(255,255,255,0.2)" />
					{/* Code brackets */}
					<path
						d="M58 56L44 68L58 80"
						stroke={strokeAccent}
						strokeWidth="2.8"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
					<path
						d="M102 56L116 68L102 80"
						stroke={strokeAccent}
						strokeWidth="2.8"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
					<path
						d="M86 52L74 84"
						stroke={strokeMuted}
						strokeWidth="2.4"
						strokeLinecap="round"
					/>
				</svg>
			);

		case "backend":
			return (
				<svg
					viewBox="0 0 160 120"
					className="w-full h-full max-w-[160px] max-h-[120px]"
					fill="none"
					aria-hidden="true"
				>
					{/* Three stacked server layers */}
					{[20, 48, 76].map((y, idx) => (
						<g key={y}>
							<rect
								x="26"
								y={y}
								width="108"
								height="22"
								rx="6"
								fill={idx === 1 ? fillGreenTint : fillDark}
								stroke={idx === 1 ? strokeAccent : strokeMuted}
								strokeWidth="1.8"
							/>
							<circle cx="40" cy={y + 11} r="3" fill={strokeAccent} />
							<circle cx="50" cy={y + 11} r="2" fill="rgba(255,255,255,0.35)" />
							<path
								d={`M96 ${y + 11}H122`}
								stroke="rgba(255,255,255,0.3)"
								strokeWidth="2"
								strokeLinecap="round"
							/>
						</g>
					))}
					{/* Vertical connectors */}
					<path d="M80 42V48M80 70V76" stroke={strokeAccent} strokeWidth="2" />
				</svg>
			);

		case "fullstack":
			return (
				<svg
					viewBox="0 0 160 120"
					className="w-full h-full max-w-[160px] max-h-[120px]"
					fill="none"
					aria-hidden="true"
				>
					{/* Frontend node (left) */}
					<rect
						x="18"
						y="28"
						width="48"
						height="38"
						rx="7"
						fill={fillDark}
						stroke={strokeMuted}
						strokeWidth="1.8"
					/>
					<path d="M18 39H66" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
					<path d="M32 49L27 54L32 59M52 49L57 54L52 59" stroke={strokeAccent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

					{/* Backend node (right) */}
					<rect
						x="94"
						y="54"
						width="48"
						height="38"
						rx="7"
						fill={fillGreenTint}
						stroke={strokeAccent}
						strokeWidth="1.8"
					/>
					<circle cx="106" cy="67" r="2.5" fill={strokeAccent} />
					<path d="M114 67H132" stroke={strokeMuted} strokeWidth="1.8" strokeLinecap="round" />
					<circle cx="106" cy="79" r="2.5" fill={strokeAccent} />
					<path d="M114 79H128" stroke="rgba(255,255,255,0.35)" strokeWidth="1.8" strokeLinecap="round" />

					{/* Connecting bridge */}
					<path
						d="M66 47H82C86 47 86 73 94 73"
						stroke={strokeAccent}
						strokeWidth="2"
						strokeDasharray="4 3"
						strokeLinecap="round"
					/>
					<circle cx="66" cy="47" r="3" fill={strokeAccent} />
					<circle cx="94" cy="73" r="3" fill={strokeAccent} />
				</svg>
			);

		case "software":
		default:
			return (
				<svg
					viewBox="0 0 160 120"
					className="w-full h-full max-w-[160px] max-h-[120px]"
					fill="none"
					aria-hidden="true"
				>
					{/* Minimal terminal / editor frame */}
					<rect
						x="22"
						y="18"
						width="116"
						height="84"
						rx="10"
						fill={fillDark}
						stroke={strokeMuted}
						strokeWidth="2"
					/>
					{/* Prompt chevron */}
					<path
						d="M38 42L50 52L38 62"
						stroke={strokeAccent}
						strokeWidth="2.6"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
					{/* Code lines */}
					<path d="M58 52H96" stroke={strokeMuted} strokeWidth="2.4" strokeLinecap="round" />
					<path d="M38 74H78" stroke="rgba(255,255,255,0.35)" strokeWidth="2.2" strokeLinecap="round" />
					<path d="M86 74H116" stroke={strokeAccent} strokeWidth="2.2" strokeLinecap="round" />
					<path d="M38 86H64" stroke="rgba(255,255,255,0.25)" strokeWidth="2.2" strokeLinecap="round" />
				</svg>
			);
	}
};

export default RoleIllustration;
