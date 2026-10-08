import ImageWithFallback from "@components/ui/ImageWithFallback";
import clsx from "clsx";
import Link from "next/link";
import React from "react";

export default function Slide({
	uuid,
	name,
	link,
	image,
	description,
	className,
}) {
	return (
		<div className="flex justify-center shrink-0 shadow-card rounded-3xl bg-white w-[380px] h-[330px] border border-line focus-within:border-lightBlue outline-none transition duration-300 hover:shadow-lift hover:border-[#BFDBFE]">
			<Link
				href={link}
				target="_blank"
				className={clsx(
					"p-6 h-full flex flex-col items-center gap-[10px] outline-none w-full ",
					className
				)}
			>
				<div className="w-full h-[150px] flex items-center justify-center rounded-2xl bg-settingsBg">
					<ImageWithFallback
						alt="card image"
						width={320}
						height={146}
						draggable={false}
						src={image}
						fallBack={"/assets/images/placeholders/websites-placeholder.svg"}
						className="w-auto h-auto max-w-[300px] max-h-[130px] select-none "
					/>
				</div>
				<div className="leading-tight w-full flex flex-col gap-2 pt-2">
					<h3 className="text-ml font-semibold text-dark text-right break-all max-h-[2lh]">
						{name}
					</h3>
					<p className="text-base text-lightGray text-ellipsis h-[2lh] break-all text-right leading-snug">
						{description}
					</p>
				</div>
			</Link>
		</div>
	);
}
