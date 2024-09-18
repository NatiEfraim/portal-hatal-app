import Hero from "@components/Hero/Hero";
import Navigation from "@components/Navigation/Navigation";

import Footer from "@components/structure/Footer";
import Header from "@components/structure/Header";

export default function Home() {
	return (
		<div className="w-full h-full  flex flex-col justify-between overflow-y-scroll ">
			<div>
				<div className="flex flex-col w-full h-[1035px] hero__background z-0 ">
					<header className="">
						<Header />
					</header>

					<section className="w-full flex-1">
						<Hero />
					</section>
				</div>

				<nav className="">
					<Navigation />
				</nav>
			</div>
			<footer className="w-full h-fit">
				<Footer />
			</footer>
		</div>
	);
}
