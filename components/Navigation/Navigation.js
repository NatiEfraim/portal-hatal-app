import WebsitesNotFound from "@components/ui/WebsitesNotFound";
import Carousel from "./Carousel";

export default function Navigation({ websites }) {
	return (
		<div className=" flex flex-col w-full min-h-[777px]  pb-9 pt-24">
			<div className="nav__sides-clamp">
				<h1 className="ml__xl-clamp font-bold">אתרים וקישורים שימושיים</h1>
				<p className="base__m-clamp">
					ריכזנו עבורכם אתרים וקישורים שימושיים, ניתן לחפש בעזרת תיבת החיפוש או
					לדפדף בין האפשרויות.
				</p>
			</div>
			<div className=" w-full flex-1 flex justify-center mt-6  ">
				{websites.length > 0 ? (
					<Carousel websites={websites} />
				) : (
					<WebsitesNotFound />
				)}
			</div>
		</div>
	);
}
