import Image from "next/image";
import React from "react";

export default function Header({ description = "", icons = [] }) {
	return (
		<div className="w-full flex justify-center text-center settingsMenuSmall:text-right settingsMenuSmall:justify-between items-center ~px-7/14 py-5 border-b border-white/10 z-10 max-h-[137px] backdrop-blur-[2px]">
			<div className="flex items-center gap-4 whitespace-nowrap shrink-0">
				<span className="hidden settingsMenuSmall:block w-1.5 h-11 rounded-full bg-gradient-to-b from-[#60A5FA] to-blue" />
				<div className="flex flex-col items-center justify-center settingsMenuSmall:items-start gap-0.5">
					<h1 className="text-slg font-bold text-white leading-tight tracking-tight">
						פורטל חט"ל
					</h1>
					{description && (
						<span className="text-base text-white/70 leading-tight">
							{description}
						</span>
					)}
				</div>
			</div>
			<div
				className="hidden shrink-0 settingsMenuSmall:flex settingsMenuSmall:gap-4 items-center bg-white/[0.08] border border-white/10 rounded-2xl px-4 py-2 backdrop-blur-md"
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
						className="w-auto h-auto max-w-[44px] max-h-[44px] "
						draggable={false}
					/>
				))}
			</div>
		</div>
	);
}
