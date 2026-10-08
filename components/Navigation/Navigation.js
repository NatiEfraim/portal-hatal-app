import Carousel from "./Carousel";
import { useState } from "react";
import Search from "@components/ui/Search";
import SectionNotFound from "@components/ui/SectionNotFound";

export default function Navigation({ websites }) {
	const [query, setQuery] = useState("");
	return (
		<div className=" flex flex-col w-full h-full min-h-[800px] gap-10  ">
			<div className="nav__sides-clamp flex flex-col gap-2">
				<span className="text-sm font-semibold text-blue tracking-wide">קישורים</span>
				<h1 className="ml__xl-clamp font-bold text-dark tracking-tight">אתרים וקישורים שימושיים</h1>
				<p className="base__m-clamp text-lightGray max-w-[70ch]">
					ריכזנו עבורכם אתרים וקישורים שימושיים, ניתן לחפש בעזרת תיבת החיפוש או
					לדפדף בין האפשרויות.
				</p>
			</div>
			<div className="w-full flex-1 flex gap-5 flex-col">
				<div className="w-full screenFold:w-1/2 nav__sides-clamp">
					<Search id={"carousel-search"} query={query} setQuery={setQuery} />
				</div>
				<div
					className=" w-full flex-1 flex flex-col  justify-center "
					id="navigation"
				>
					{websites.length > 0 ? (
						<Carousel websites={websites} query={query} setQuery={setQuery} />
					) : (
						<SectionNotFound
							text={"לא נמצאו אתרים"}
							image={"/assets/images/websitesNotFound.svg"}
						/>
					)}
				</div>
			</div>
		</div>
	);
}
