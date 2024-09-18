import Hero from "@components/Hero/Hero";
import Navigation from "@components/Navigation/Navigation";

import Header from "@components/structure/Header";

export default async function Home() {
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
			<footer className="w-full py-7  bg-dark text-white text-base flex justify-center items-center  z-10">
				פותח ע״י מסגרת אמ״ת
			</footer>
		</div>
	);
}
