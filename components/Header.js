import clsx from "clsx";
import Image from "next/image";
import React from "react";

export default function Header({ title, description, icons = [], color }) {
	console.log("icons", icons);

	return (
		<div
			className={clsx(
				"w-full flex justify-center text-center settingsMenuSmall:text-right settingsMenuSmall:justify-between items-center ~px-7/14 py-8 border-b  border-opacity-50 z-10 min-h-[132px]",
				color
			)}
		>
			<div className="flex flex-col  items-center justify-center settingsMenuSmall:items-start whitespace-nowrap shrink-0">
				<Image
					width={180}
					height={37}
					alt="header title image"
					src={title}
					className="w-[180px] h-[37px]  "
					draggable={false}
					priority
				/>
				{description && (
					<span
						className={clsx("text-base helvetica settingsMenuShort: ", color)}
					>
						{description}
					</span>
				)}
			</div>
			<div
				className="hidden shrink-0  settingsMenuSmall:flex settingsMenuSmall:gap-4"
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
						className="w-auto h-auto max-w-[50px] max-h-[50px]"
						draggable={false}
					/>
				))}
			</div>
		</div>
	);
}
