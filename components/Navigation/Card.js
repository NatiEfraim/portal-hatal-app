import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Card({
	id,
	title,
	description,
	image,
	url,
	className,
}) {
	return (
		<div className="flex  justify-center p-6 shrink-0 shadow-card rounded-2xl bg-white  w-[368px] h-[322px] border border-[#EBEBEB] focus-within:border-lightBlue outline-none">
			<Link
				href={url}
				target="_blank"
				className={clsx("flex flex-col gap-6 outline-none", className)}
			>
				<div className="shrink-0">
					<Image
						alt="card image"
						width={320}
						height={146}
						src={image}
						className="min-w-[320px] max-w-[320px] w-auto h-auto max-h-[146px]"
					/>
				</div>
				<hr className="text-[#EBEBEB] border-[#EBEBEB]" />
				<div className="leading-tight">
					<h3 className="text-ml font-bold ">{title}</h3>
					<p className="text-m">{description}</p>
				</div>
			</Link>
		</div>
	);
}
