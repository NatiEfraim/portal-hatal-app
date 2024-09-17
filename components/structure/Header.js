import Image from "next/image";
import React from "react";

export default function Header() {
	return (
		<div className="w-full  text-white flex justify-center text-center screenS:text-right screenS:justify-between items-center px-14 py-8 border-b border-white border-opacity-50">
			<div className="flex flex-col whitespace-nowrap">
				<h2 className="text-4xl leading ">פורטל חט"ל</h2>
				<p className="text-xl ">עליונות טכנולוגית - Hatal Inside</p>
			</div>
			<div className=" hidden screenS:flex screenS:gap-4 screenS:items-center">
				<Image
					width={45}
					height={45}
					alt="Zroa Hayabasha Icon"
					src="/assets/icons/header/zroa-hayabasha.svg"
					quality={100}
					className="w-[45px] h-[45px] shrink-0"
				/>
				<Image
					width={45}
					height={45}
					alt="Atal Icon"
					src="/assets/icons/header/atal.svg"
					quality={100}
					className="w-[45px] h-[45px] shrink-0"
				/>
				<Image
					width={45}
					height={45}
					alt="Hatal Icon"
					src="/assets/icons/header/hatal.svg"
					quality={100}
					className="w-[45px] h-[45px] shrink-0"
				/>
				<Image
					width={51}
					height={50}
					alt="Hatal Inside Icon"
					src="/assets/icons/header/hatal-inside.svg"
					quality={100}
					className="w-[51px] h-[50px] shrink-0"
				/>
			</div>
		</div>
	);
}
