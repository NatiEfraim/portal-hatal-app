import React from "react";
import AdminButtons from "./AdminButtons";

export default function Hero() {
	return (
		<div className="w-full h-full flex flex-col text-white pt-6">
			<div className="w-full h-[47px] max-h-[47px]  pl-6">
				<AdminButtons />
			</div>
			<div className="px-[140px]">hero</div>
		</div>
	);
}
