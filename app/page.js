import Content from "@components/structure/Content";
import Footer from "@components/structure/Footer";
import Header from "@components/structure/Header";

export default function Home() {
	return (
		<div className="w-full h-full flex flex-col justify-between">
			<div className="w-full h-[964px] hero__background ">
				<Header />
				<Content />
			</div>
			<Footer />
		</div>
	);
}
