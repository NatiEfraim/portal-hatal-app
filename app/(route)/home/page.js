"use server";
import axios from "@app/lib/axios";
import Header from "@components/Header";
import Hero from "@components/Hero/Hero";
import Navigation from "@components/Navigation/Navigation";

import {
	admins as adminsData,
	websites as websitesData,
	rahtal as rahtalData,
} from "@utils/data";
import { toast } from "react-toastify";

export default async function HomePage() {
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
