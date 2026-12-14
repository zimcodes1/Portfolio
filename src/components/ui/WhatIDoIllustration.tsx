import { motion, useReducedMotion } from "framer-motion";
import type { RoleIllustrationType } from "../../data/roles";

interface WhatIDoIllustrationProps {
	type: RoleIllustrationType;
	isActive: boolean;
}

const GREEN = "#05df72";
const BORDER = "rgba(255,255,255,0.16)";
const PANEL_BG = "#111513";
const PANEL_BG_ALT = "#0b0e0c";
const MUTED = "rgba(255,255,255,0.28)";
const SOFT = "rgba(255,255,255,0.58)";

const WhatIDoIllustration = ({ type, isActive }: WhatIDoIllustrationProps) => {
	const reduceMotion = useReducedMotion();
	const animateLoop = isActive && !reduceMotion;

	switch (type) {
		case "cybersecurity":
			return (
				<svg viewBox="0 0 280 220" className="w-full h-full max-w-[280px]" fill="none" aria-hidden="true">
					{/* Background grid nodes */}
					<circle cx="42" cy="54" r="14" fill={PANEL_BG} stroke={BORDER} strokeWidth="1.5" />
					<circle cx="238" cy="54" r="14" fill={PANEL_BG} stroke={BORDER} strokeWidth="1.5" />
					<circle cx="42" cy="166" r="14" fill={PANEL_BG} stroke={BORDER} strokeWidth="1.5" />
					<circle cx="238" cy="166" r="14" fill={PANEL_BG} stroke={BORDER} strokeWidth="1.5" />

					<path d="M56 54H94M186 54H224M56 166H94M186 166H224" stroke={BORDER} strokeWidth="1.4" strokeDasharray="4 4" />

					{/* Animated pulse dots along security perimeter */}
					<motion.circle
						r="3"
						fill={GREEN}
						animate={animateLoop ? { cx: [56, 94], opacity: [0, 1, 0] } : { cx: 75, opacity: 0.6 }}
						cy={54}
						transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
					/>
					<motion.circle
						r="3"
						fill={GREEN}
						animate={animateLoop ? { cx: [224, 186], opacity: [0, 1, 0] } : { cx: 205, opacity: 0.6 }}
						cy={166}
						transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
					/>

					{/* Central Shield */}
					<path
						d="M140 34L194 53V95C194 134 170 162 140 176C110 162 86 134 86 95V53L140 34Z"
						fill={PANEL_BG}
						stroke={GREEN}
						strokeWidth="2"
					/>
					<path
						d="M140 46L182 61V95C182 127 163 150 140 162C117 150 98 127 98 95V61L140 46Z"
						fill="rgba(5,223,114,0.06)"
						stroke="rgba(5,223,114,0.28)"
						strokeWidth="1.2"
					/>

					{/* Lock inside shield */}
					<path
						d="M127 98V88C127 80.8 132.8 75 140 75C147.2 75 153 80.8 153 88V98"
						stroke={SOFT}
						strokeWidth="2.4"
						strokeLinecap="round"
					/>
					<rect x="120" y="98" width="40" height="30" rx="6" fill={PANEL_BG_ALT} stroke={GREEN} strokeWidth="2" />
					<circle cx="140" cy="111" r="3.5" fill={GREEN} />
					<path d="M140 114.5V120" stroke={GREEN} strokeWidth="2.2" strokeLinecap="round" />

					{/* Scanning beam */}
					{animateLoop && (
						<motion.line
							x1="96"
							x2="184"
							stroke={GREEN}
							strokeWidth="1.5"
							strokeOpacity="0.65"
							animate={{ y1: [60, 152, 60], y2: [60, 152, 60] }}
							transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
						/>
					)}
				</svg>
			);

		case "mobile":
			return (
				<svg viewBox="0 0 280 220" className="w-full h-full max-w-[280px]" fill="none" aria-hidden="true">
					{/* Phone body */}
					<rect x="78" y="20" width="96" height="180" rx="16" fill={PANEL_BG} stroke={BORDER} strokeWidth="2" />
					<rect x="86" y="34" width="80" height="148" rx="8" fill={PANEL_BG_ALT} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
					<rect x="112" y="25" width="28" height="3.5" rx="1.75" fill={MUTED} />

					{/* Top status card */}
					<rect x="94" y="44" width="64" height="30" rx="6" fill={PANEL_BG} stroke="rgba(5,223,114,0.35)" strokeWidth="1.2" />
					<circle cx="106" cy="59" r="5" fill={GREEN} />
					<rect x="116" y="54" width="32" height="4" rx="2" fill={SOFT} />
					<rect x="116" y="62" width="22" height="3.5" rx="1.75" fill={MUTED} />

					{/* Animated list items */}
					<motion.rect
						x="94"
						y="82"
						width="64"
						height="18"
						rx="5"
						fill={PANEL_BG}
						stroke={BORDER}
						strokeWidth="1.2"
						animate={animateLoop ? { opacity: [0.6, 1, 0.6] } : undefined}
						transition={{ duration: 2.2, repeat: Infinity }}
					/>
					<rect x="94" y="106" width="64" height="18" rx="5" fill={PANEL_BG} stroke={BORDER} strokeWidth="1.2" />

					{/* Floating notification/widget card */}
					<motion.g
						animate={animateLoop ? { y: [0, -5, 0] } : undefined}
						transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
					>
						<rect x="148" y="108" width="86" height="68" rx="12" fill={PANEL_BG} stroke={GREEN} strokeWidth="1.6" />
						<rect x="160" y="122" width="40" height="4" rx="2" fill={SOFT} />
						<rect x="160" y="132" width="62" height="14" rx="4" fill="rgba(5,223,114,0.12)" stroke="rgba(5,223,114,0.35)" strokeWidth="1" />
						<circle cx="171" cy="158" r="5" fill={GREEN} />
						<rect x="182" y="156" width="36" height="4" rx="2" fill={MUTED} />
					</motion.g>

					{/* Bottom nav pill */}
					<rect x="110" y="190" width="32" height="3" rx="1.5" fill={GREEN} />
				</svg>
			);

		case "frontend":
			return (
				<svg viewBox="0 0 280 220" className="w-full h-full max-w-[280px]" fill="none" aria-hidden="true">
					{/* Code Editor Window (inspired by Sample 1) */}
					<rect x="24" y="24" width="184" height="142" rx="12" fill={PANEL_BG} stroke={BORDER} strokeWidth="1.8" />
					<circle cx="40" cy="39" r="3" fill={GREEN} />
					<circle cx="51" cy="39" r="3" fill={MUTED} />
					<circle cx="62" cy="39" r="3" fill={MUTED} />

					{/* Code lines */}
					<rect x="38" y="58" width="76" height="6" rx="3" fill={SOFT} />
					<rect x="48" y="72" width="28" height="6" rx="3" fill={MUTED} />
					<rect x="48" y="86" width="10" height="6" rx="3" fill={GREEN} />
					<rect x="48" y="100" width="108" height="6" rx="3" fill={MUTED} />
					<motion.rect
						x="48"
						y="114"
						width="92"
						height="6"
						rx="3"
						fill={GREEN}
						animate={animateLoop ? { width: [40, 96, 96] } : undefined}
						transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
					/>
					<rect x="38" y="128" width="44" height="6" rx="3" fill={SOFT} />
					{/* Blinking cursor */}
					<motion.rect
						x="88"
						y="126"
						width="2.5"
						height="10"
						rx="1"
						fill={GREEN}
						animate={animateLoop ? { opacity: [1, 0, 1] } : undefined}
						transition={{ duration: 0.9, repeat: Infinity }}
					/>

					{/* Overlapping Preview Card */}
					<rect x="148" y="96" width="108" height="100" rx="12" fill={PANEL_BG_ALT} stroke={BORDER} strokeWidth="1.8" />
					<rect x="160" y="108" width="42" height="5" rx="2.5" fill={MUTED} />
					<rect x="160" y="120" width="84" height="24" rx="6" fill="rgba(5,223,114,0.1)" stroke="rgba(5,223,114,0.28)" strokeWidth="1" />

					{/* Progress ring */}
					<circle cx="178" cy="168" r="14" stroke={MUTED} strokeWidth="4" />
					<motion.circle
						cx="178"
						cy="168"
						r="14"
						stroke={GREEN}
						strokeWidth="4"
						strokeLinecap="round"
						strokeDasharray="88"
						animate={animateLoop ? { strokeDashoffset: [88, 26, 26] } : { strokeDashoffset: 26 }}
						transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
						transform="rotate(-90 178 168)"
					/>
					<rect x="202" y="162" width="40" height="4.5" rx="2.25" fill={SOFT} />
					<rect x="202" y="172" width="30" height="4.5" rx="2.25" fill={MUTED} />
				</svg>
			);

		case "backend":
			return (
				<svg viewBox="0 0 280 220" className="w-full h-full max-w-[280px]" fill="none" aria-hidden="true">
					{/* Top Gateway Node (inspired by Sample 2) */}
					<rect x="70" y="20" width="140" height="42" rx="10" fill={PANEL_BG} stroke={BORDER} strokeWidth="1.6" />
					<rect x="86" y="33" width="60" height="6" rx="3" fill={SOFT} />
					<rect x="86" y="45" width="44" height="4" rx="2" fill={MUTED} />
					<rect x="172" y="33" width="24" height="14" rx="7" fill={GREEN} />

					{/* Connector 1 */}
					<path d="M140 62V92" stroke={MUTED} strokeWidth="1.8" strokeDasharray="4 4" />
					<motion.circle
						cx="140"
						r="3.5"
						fill={GREEN}
						animate={animateLoop ? { cy: [64, 90], opacity: [0, 1, 0] } : { cy: 77, opacity: 0.8 }}
						transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
					/>

					{/* Middle Middleware Node + Side Satellites */}
					<circle cx="32" cy="113" r="14" fill={PANEL_BG} stroke={GREEN} strokeWidth="1.6" />
					<path d="M46 113H70" stroke={BORDER} strokeWidth="1.5" />
					<circle cx="248" cy="113" r="14" fill={PANEL_BG} stroke={GREEN} strokeWidth="1.6" />
					<path d="M210 113H234" stroke={BORDER} strokeWidth="1.5" />

					<rect x="70" y="92" width="140" height="42" rx="10" fill={PANEL_BG} stroke={BORDER} strokeWidth="1.6" />
					<rect x="84" y="106" width="30" height="14" rx="7" fill="rgba(255,255,255,0.1)" />
					<rect x="122" y="106" width="30" height="14" rx="7" fill="rgba(255,255,255,0.1)" />
					<rect x="160" y="106" width="36" height="14" rx="7" fill={GREEN} />

					{/* Connector 2 */}
					<path d="M140 134V162" stroke={MUTED} strokeWidth="1.8" strokeDasharray="4 4" />
					<motion.circle
						cx="140"
						r="3.5"
						fill={GREEN}
						animate={animateLoop ? { cy: [136, 160], opacity: [0, 1, 0] } : { cy: 148, opacity: 0.8 }}
						transition={{ duration: 1.4, repeat: Infinity, ease: "linear", delay: 0.6 }}
					/>

					{/* Bottom Database Cylinder */}
					<path d="M90 172V194C90 201 112 206 140 206C168 206 190 201 190 194V172" fill={PANEL_BG} stroke={BORDER} strokeWidth="1.6" />
					<path d="M90 183C90 190 112 195 140 195C168 195 190 190 190 183" stroke={BORDER} strokeWidth="1.4" />
					<ellipse cx="140" cy="172" rx="50" ry="11" fill="rgba(5,223,114,0.14)" stroke={GREEN} strokeWidth="1.6" />
				</svg>
			);

		case "fullstack":
			return (
				<svg viewBox="0 0 280 220" className="w-full h-full max-w-[280px]" fill="none" aria-hidden="true">
					{/* Client Card */}
					<rect x="24" y="34" width="96" height="82" rx="10" fill={PANEL_BG} stroke={BORDER} strokeWidth="1.8" />
					<path d="M24 52H120" stroke={BORDER} strokeWidth="1.2" />
					<circle cx="36" cy="43" r="2.5" fill={GREEN} />
					<circle cx="45" cy="43" r="2.5" fill={MUTED} />
					<path d="M52 74L42 84L52 94M92 74L102 84L92 94" stroke={GREEN} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
					<path d="M77 70L67 98" stroke={SOFT} strokeWidth="2" strokeLinecap="round" />

					{/* Server Card */}
					<rect x="160" y="104" width="96" height="82" rx="10" fill={PANEL_BG} stroke={GREEN} strokeWidth="1.8" />
					<rect x="174" y="120" width="68" height="16" rx="4" fill={PANEL_BG_ALT} stroke={BORDER} strokeWidth="1.2" />
					<circle cx="184" cy="128" r="2.5" fill={GREEN} />
					<rect x="194" y="126" width="36" height="4" rx="2" fill={SOFT} />
					<rect x="174" y="144" width="68" height="16" rx="4" fill={PANEL_BG_ALT} stroke={BORDER} strokeWidth="1.2" />
					<circle cx="184" cy="152" r="2.5" fill={GREEN} />
					<rect x="194" y="150" width="28" height="4" rx="2" fill={MUTED} />
					<rect x="174" y="168" width="42" height="5" rx="2.5" fill="rgba(5,223,114,0.35)" />

					{/* Bidirectional Bridge */}
					<path
						d="M120 75H142C148 75 148 145 160 145"
						stroke={GREEN}
						strokeWidth="2"
						strokeDasharray="5 4"
						strokeLinecap="round"
					/>
					<motion.circle
						r="4"
						fill={GREEN}
						animate={
							animateLoop
								? { cx: [120, 145, 160], cy: [75, 110, 145], opacity: [0, 1, 0] }
								: { cx: 145, cy: 110, opacity: 0.8 }
						}
						transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
					/>
				</svg>
			);

		case "software":
		default:
			return (
				<svg viewBox="0 0 280 220" className="w-full h-full max-w-[280px]" fill="none" aria-hidden="true">
					{/* Terminal / Architecture Frame */}
					<rect x="32" y="28" width="216" height="164" rx="14" fill={PANEL_BG} stroke={BORDER} strokeWidth="1.8" />
					<path d="M32 52H248" stroke={BORDER} strokeWidth="1.2" />
					<circle cx="48" cy="40" r="3" fill={GREEN} />
					<circle cx="59" cy="40" r="3" fill={MUTED} />
					<circle cx="70" cy="40" r="3" fill={MUTED} />

					{/* Prompt & animated command */}
					<path d="M52 76L64 86L52 96" stroke={GREEN} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
					<motion.rect
						x="74"
						y="83"
						width="94"
						height="6"
						rx="3"
						fill={SOFT}
						animate={animateLoop ? { width: [24, 98, 98] } : undefined}
						transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
					/>

					{/* Modular blocks */}
					<rect x="52" y="116" width="52" height="52" rx="8" fill={PANEL_BG_ALT} stroke={BORDER} strokeWidth="1.4" />
					<circle cx="78" cy="142" r="8" stroke={GREEN} strokeWidth="2" />

					<rect x="114" y="116" width="52" height="52" rx="8" fill="rgba(5,223,114,0.08)" stroke={GREEN} strokeWidth="1.4" />
					<rect x="126" y="134" width="28" height="4" rx="2" fill={GREEN} />
					<rect x="126" y="144" width="20" height="4" rx="2" fill={SOFT} />

					<rect x="176" y="116" width="52" height="52" rx="8" fill={PANEL_BG_ALT} stroke={BORDER} strokeWidth="1.4" />
					<path d="M192 142L200 150L214 134" stroke={GREEN} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
				</svg>
			);
	}
};

export default WhatIDoIllustration;
