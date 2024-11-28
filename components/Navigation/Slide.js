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
		<div className="flex  justify-center  shrink-0 shadow-card rounded-2xl bg-white  w-[400px] h-[349px] border border-[#EBEBEB] focus-within:border-lightBlue outline-none">
			<Link
				href={link}
				target="_blank"
				className={clsx(
					"p-6 flex flex-col items-center gap-3 outline-none w-full h-fit",
					className
				)}
			>
				<div className="w-[320px] h-[146px] flex items-center justify-center  ">
					<ImageWithFallback
						alt="card image"
						width={320}
						height={146}
						draggable={false}
						src={image}
						fallBack={"/assets/images/placeholders/websites-placeholder.svg"}
						className="w-auto h-auto max-w-[320px]  max-h-[146px] select-none "
					/>
				</div>
				<hr className="text-[#EBEBEB] border-[#EBEBEB] border w-full" />
				<div className="leading-tight w-full flex flex-col gap-3  ">
					<h3 className="text-ml font-bold  text-right break-words">{name}</h3>
					<p
						className="text-m text-ellipsis h-[2lh] break-words leading-none text-right pr-1"
						dir="ltr"
					>
						{description}
					</p>
				</div>
			</Link>
		</div>
	);
}
