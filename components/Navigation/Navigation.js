import React from "react";

import Carousel from "./Carousel";

export default function Navigation() {
	return (
		<div className=" flex flex-col w-full h-[753px] nav__sides-clamp pb-9 pt-24">
			<h1 className="ml__xl-clamp font-bold">אתרים וקישורים שימושיים</h1>
			<p className="base__m-clamp">
				ריכזנו עבורכם אתרים וקישורים שימושיים, ניתן לחפש בעזרת תיבת החיפוש או
				לדפדף בין האפשרויות.
			</p>
			<div className="w-full flex-1 flex justify-center mt-6  ">
				<Carousel />
			</div>
		</div>
	);
}
