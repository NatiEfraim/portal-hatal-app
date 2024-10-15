import Header from "@components/Header";
import Hero from "@components/Hero/Hero";
import Navigation from "@components/Navigation/Navigation";
import axios from "./lib/axios";
import {
	admins as adminsData,
	websites as websitesData,
	rahtal as rahtalData,
} from "@utils/data";

export default async function Home() {
	// let websites = [];
	// async function getWebsites() {
	// 	try {
	// 		const response = await axios.get("/websites");
	// 		console.log("response", response);

	// 		return response?.data ?? [];
	// 	} catch (error) {
	// 		console.error("Error fetching websites:", error);
	// 		return []; // Fallback in case of error
	// 	}
	// }
	// websites = await getWebsites();
	const rahtal = rahtalData;
	const websites = websitesData;
	const admins = adminsData;

	return (
		<div className="w-full h-full  flex flex-col justify-between overflow-y-scroll ">
			<div className="w-full flex-auto">
				<div className="flex flex-col w-full h-[1035px] background z-0 ">
					<header className="">
						<Header
							title="/assets/images/header-title-white.svg"
							icons="/assets/icons/header-icons-transparent.svg"
							color="text-white border-white"
						/>
					</header>

					<section className="w-full flex-1">
						<Hero
							admins={admins}
							websites={websites}
							rahtal={rahtal}
						/>
					</section>
				</div>

				<section
					className="w-full h-fit"
					id="navigation"
				>
					<Navigation websites={websites} />
				</section>
			</div>
			<footer
				id="footer"
				className="w-full py-7  bg-dark text-white text-base flex justify-center items-center  z-10"
			>
				פותח ע״י מסגרת אמ״ת
			</footer>
		</div>
	);
}
