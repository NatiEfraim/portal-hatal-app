import ImageWithFallback from "@components/ui/ImageWithFallback";
import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Card({
	uuid,
	name,
	link,
	image_url,
	description,
	className,
}) {
	return (
		<div className="flex  justify-center  shrink-0 shadow-card rounded-2xl bg-white  w-[368px] h-[322px] border border-[#EBEBEB] focus-within:border-lightBlue outline-none">
			<Link
				href={link}
				target="_blank"
				className={clsx(
					"p-6 flex flex-col gap-4 outline-none w-full h-fit",
					className
				)}
			>
				<div className="shrink-0">
					<ImageWithFallback
						alt="card image"
						width={320}
						height={146}
						draggable={false}
						src={image_url || ""}
						fallBack={"/assets/images/placeholders/websites-placeholder.png"}
						className="min-w-[320px] max-w-[320px] w-auto h-auto max-h-[146px]"
					/>
				</div>
				<hr className="text-[#EBEBEB] border-[#EBEBEB]" />
				<div className="leading-tight w-full flex flex-col gap-2  ">
					<h3 className="text-ml font-bold truncate text-right">{name}</h3>
					<p
						className="text-m  overflow-y-auto scrollbar scroll-smooth text-ellipsis h-[2lh] leading-none text-right pr-1"
						dir="ltr"
					>
						{description}
					</p>
				</div>
			</Link>
		</div>
	);
}
