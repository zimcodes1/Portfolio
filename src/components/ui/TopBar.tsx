"use client";

import { useEffect, useState } from "react";

export default function TopNav() {
	const [isPastHero, setIsPastHero] = useState(false);

	useEffect(() => {
		const updateBackground = () => {
			const hero =
				document.getElementById("hero") ??
				document.querySelector<HTMLElement>("main > section");
			const heroBottom =
				hero?.getBoundingClientRect().bottom ?? window.innerHeight;

			setIsPastHero(heroBottom <= 0);
		};

		updateBackground();
		window.addEventListener("scroll", updateBackground, { passive: true });
		window.addEventListener("resize", updateBackground);

		return () => {
			window.removeEventListener("scroll", updateBackground);
			window.removeEventListener("resize", updateBackground);
		};
	}, []);

	return (
		<div
			className={`w-full h-16 sm:h-20 flex justify-between items-center backdrop-blur-xl pt-4 fixed top-0 left-0 px-4 sm:px-8 md:px-20 lg:px-40 z-20 transition-colors duration-300 ${
				isPastHero ? "bg-[#111111]" : "bg-black/5"
			}`}
		>
			<img
				src="/images/logo2.png"
				className="w-auto h-8 sm:h-10"
				alt="My logo"
			/>
			<button className="p-2 px-4 sm:p-3 sm:px-6 rounded-4xl bg-[#05df72] hover:opacity-80 transition duration-300 cursor-pointer text-black font-bold text-sm sm:text-base">
				Hire me
			</button>
		</div>
	);
}
