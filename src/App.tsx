import React, { useState } from "react";
import Navigation from "./components/ui/Navigation";
import Hero from "./components/ui/HeroSection";
import WhatIDo from "./components/WhatIDo";
import Skills from "./components/ui/Skills";
import Projects from "./components/ui/Projects";
import About from "./components/ui/About";
import Contact from "./components/ui/Contact";
import Footer from "./components/ui/Footer";
import BackToTop from "./components/ui/BackToTop";
import TopNav from "./components/ui/TopBar";
import Preloader from "./components/ui/Preloader";

const AppLayout: React.FC = () => {
	const [preloaderDone, setPreloaderDone] = useState(false);

	return (
		<div className="min-h-screen bg-black text-white overflow-x-clip">
			<Preloader onComplete={() => setPreloaderDone(true)} />
			<TopNav />
			<Navigation />

			<main className="overflow-x-clip">
				<Hero startAnimation={preloaderDone} />
				<WhatIDo />
				<Skills />
				<Projects />
				<About />
				<Contact />
			</main>

			<Footer />
			<BackToTop />
		</div>
	);
};

export default AppLayout;
