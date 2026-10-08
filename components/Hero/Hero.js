"use client";
import Image from "next/image";
import Link from "next/link";
import ImageWithFallback from "@components/ui/ImageWithFallback";
import { initialGeneralData } from "@utils/data";

import { generateHTML } from "@tiptap/core";
import Text from "@tiptap/extension-text";
import Paragraph from "@tiptap/extension-paragraph";
import Document from "@tiptap/extension-document";
import Bold from "@tiptap/extension-bold";
import { Color } from "@tiptap/extension-color";
import TextStyle from "@tiptap/extension-text-style";
import History from "@tiptap/extension-history";
import FontFamily from "@tiptap/extension-font-family";
import TextDirection from "tiptap-text-direction";
import { FontSize } from "@components/Settings/sections/General/FontSize";
import { useEffect, useState } from "react";
export default function Hero({
	user,
	header,
	general = initialGeneralData,
	hero,
	websites,
	updateHeader,
	updateGeneral,
	updateHero,
	updateWebsites,
	setLoading,
}) {
	const [html, setHtml] = useState("");

	useEffect(() => {
		const generated = generateHTML(general, [
			FontFamily,
			Document,
			Paragraph,
			Text,
			TextDirection,
			History,
			FontSize,
			Bold,
			TextStyle,
			Color,
		]);
		setHtml(generated);
	}, [general]);

	return (
		<div className="w-full h-full flex flex-col text-white pt-14 hero__gap-clamp  screenS:gap-14 ">
			<div className="hero__sides-clamp  flex justify-between  h-full screenFold:h-auto ">
				<div className="flex flex-col screenFold:justify-between gap-10 screenFold:gap-5 screenFold:w-[63%]">
					<div
						className="flex flex-col gap-3 min-h-[300px] w-full text-m leading-relaxed text-white/90 [&_p]:max-w-[60ch]"
						dangerouslySetInnerHTML={{ __html: html }}
					>
						{/* <ReadOnlyEditor key={JSON.stringify(general)} content={general} /> */}
					</div>
					<div className=" flex justify-start items-center ">
						<Link
							href="#navigation"
							className="flex items-center justify-center text-center font-main rounded-xl disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-lightBlue outline-offset-2 outline-none bg-blue font-medium base__m-clamp screenXS:py-3 screenXS:px-6 px-4 py-2 gap-2 shadow-[0_10px_30px_-10px_rgba(37,99,235,0.8)] hover:-translate-y-0.5 hover:brightness-110 transition duration-300 ease "
							onClick={(e) => {
								e.preventDefault();
								const target = document.querySelector("#navigation");
								if (target) {
									target.scrollIntoView({ behavior: "smooth" }); // Smooth scroll
								}
							}}
						>
							אתרים וקישורים שימושיים
							<Image
								alt="arrow icon"
								width={24}
								height={24}
								src="/assets/icons/arrow-link.svg"
								className="h-6 w-6"
							/>
						</Link>
					</div>
				</div>
				<div className="hidden   items-center justify-center gap-6 shrink-0 screenFold:flex screenFold:flex-col ">
					<div className="hero__image-container-clamp flex items-center justify-center rounded-4xl bg-white/[0.06] border border-white/10 p-3 backdrop-blur-sm">
						<ImageWithFallback
							alt="hero image"
							width={400}
							height={477}
							draggable={false}
							src={hero?.image}
							fallBack={"/assets/images/placeholders/hero-placeholder.svg"}
							className="w-auto h-auto hero__image-clamp shrink-0 shadow-hero rounded-3xl "
							priority
						/>
					</div>

					<div className="w-full h-fit flex flex-col text-center items-center justify-center gap-1">
						<h2 className="text-ml font-semibold text-shadow max-w-[24ch] break-words text-center min-h-[1lh] ">
							{hero?.full_name}
						</h2>
						<span className="text-sm font-medium text-white/80 bg-white/10 border border-white/10 rounded-full px-3 py-1">ראש החט״ל</span>
					</div>
				</div>
			</div>
		</div>
	);
}
