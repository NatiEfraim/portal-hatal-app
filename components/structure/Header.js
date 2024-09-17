import Image from "next/image";
import React from "react";

export default function Header() {
	return (
		<div className="w-full  text-white flex justify-center text-center screenS:text-right screenS:justify-between items-center px-14 py-8 border-b border-white border-opacity-50">
			<div className="flex flex-col whitespace-nowrap">
				<h2 className="text-[44px] leading-tight font-bold  ">פורטל חט"ל</h2>
				<p className="text-xl ">עליונות טכנולוגית - Hatal Inside</p>
			</div>
			<div className="hidden shrink-0  screenS:flex">
				<Image
					width={234}
					height={50}
					alt="header icons"
					src="/assets/icons/header-icons.svg"
					quality={100}
					className="w-fit h-[50px]  screenL:h-[70px]"
				/>
			</div>
		</div>
	);
}
