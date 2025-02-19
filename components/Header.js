import Image from "next/image";
import React from "react";

export default function Header({ description = "", icons = [] }) {
	return (
		<div className="w-full flex justify-center text-center settingsMenuSmall:text-right settingsMenuSmall:justify-between items-center ~px-7/14 py-8 border-b border-white  border-opacity-30 z-10 max-h-[137px]">
			<div className="flex flex-col  items-center justify-center settingsMenuSmall:items-start whitespace-nowrap shrink-0 gap-1">
				<h1 className="text-lg font-bold text-white leading-tight">
					פורטל חט"ל
				</h1>
				{description && (
					<span className="text-base  text-white leading-tight">
						{description}
					</span>
				)}
			</div>
			<div
				className="hidden shrink-0  settingsMenuSmall:flex settingsMenuSmall:gap-4  "
				dir="ltr"
			>
				{icons?.map((icon) => (
					<Image
						key={icon?.id}
						width={50}
						height={50}
						alt="header icons"
						src={icon?.image}
						quality={100}
						priority
						className="w-auto h-auto max-w-[50px] max-h-[50px] "
						draggable={false}
					/>
				))}
			</div>
		</div>
	);
}
