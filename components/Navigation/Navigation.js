import React from "react";
import Links from "./Links";
import Card from "./Card";

export default function Navigation() {
	return (
		<div className=" flex flex-col w-full h-[753px] nav__sides-clamp pb-9 pt-24">
			Navigation
			<div className="w-full flex-1 ">
				<Links />
			</div>
		</div>
	);
}
