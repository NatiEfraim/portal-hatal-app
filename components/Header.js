import Image from "next/image";
import React from "react";

export default function Header() {
	return (
		<div className="w-full  text-white flex justify-center text-center screenS:text-right screenS:justify-between items-center px-14 py-8 border-b border-white border-opacity-50 z-10 min-h-[132px]">
			<div className="flex flex-col items-center screenS:items-start whitespace-nowrap shrink-0">
				<Image
					width={180}
					height={37}
					alt="header title image"
					src="/assets/images/header-title.svg"
					quality={100}
					className="w-[180px] h-[37px]  "
				/>
				<p className="text-base hidden screenXS:block ">
					עליונות טכנולוגית - Hatal Inside
				</p>
			</div>
			<div className="hidden shrink-0  screenS:flex">
				<Image
					width={234}
					height={50}
					alt="header icons"
					src="/assets/icons/header-icons.svg"
					quality={100}
					className="w-[234px] h-[50px]"
				/>
			</div>
		</div>
	);
}
