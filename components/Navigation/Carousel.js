"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import {
	Navigation,
	Pagination,
	EffectCoverflow,
	Keyboard,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import "@styles/links.css";
import Card from "./Card";
import { useEffect, useRef, useState } from "react";
import Search from "@components/ui/Search";
import clsx from "clsx";
import { ChevronsLeft, ChevronsRight } from "lucide-react";
import { toast } from "react-toastify";
import Image from "next/image";

export default function Carousel({ websites }) {
	const [query, setQuery] = useState("");

	const swiperRef = useRef(null);
	const initialSlideIndex = Math.floor(websites.length / 2);

	useEffect(() => {
		if (!query) return;
		function searchWebsite(query) {
			const matchingSlide = websites.findIndex(
				(website) =>
					website?.name?.toLowerCase()?.includes(query?.toLowerCase()) ||
					website?.description?.toLowerCase()?.includes(query?.toLowerCase())
			);

			if (matchingSlide !== -1) {
				swiperRef.current.slideToLoop(matchingSlide, 1000, true);
				return;
			}
			if (!toast.isActive("searchNotFound")) {
				toast.error("לא נמצא אתר", {
					toastId: "searchNotFound",
				});
			}
		}
		searchWebsite(query);
	}, [query, websites]);

	const content =
		websites && websites.length !== 0 ? (
			websites?.map((website) => (
				<SwiperSlide key={website?.uuid}>
					{({ isActive, isNext, isPrev, isVisible }) => (
						<Card
							{...website}
							className={clsx("", {
								"opacity-100": isActive,
								"opacity-80": isNext || isPrev,
								"opacity-60 ": !isActive && !isNext && !isPrev,
							})}
						/>
					)}
				</SwiperSlide>
			))
		) : (
			<div className="w-full flex flex-col items-center gap-2 justify-center">
				<Image
					src={"/assets/images/notFound.svg"}
					width={677}
					height={450}
					alt="notFound image"
					className="w-[500px] h-auto "
					priority
				/>
				<span className="text-m">לא נמצאו אתרים</span>
			</div>
		);
	const isDynamic = websites?.length > 10 ? true : false;
	return (
		<div className="relative w-full h-full flex flex-col gap-14">
			<div className="w-full screenFold:w-1/2 nav__sides-clamp">
				<Search
					query={query}
					setQuery={setQuery}
				/>
			</div>
			<div className=" w-full flex-auto">
				<Swiper
					ref={swiperRef}
					modules={[Navigation, Pagination, EffectCoverflow, Keyboard]}
					grabCursor
					centeredSlides
					loop={true}
					onInit={(swiper) => {
						swiperRef.current = swiper;
					}}
					slidesPerView={"auto"}
					spaceBetween={84}
					speed={300}
					keyboard
					initialSlide={initialSlideIndex}
					navigation={{
						nextEl: ".swiper-button-next",
						prevEl: ".swiper-button-prev",
						clickable: true,
					}}
					effect="coverflow"
					coverflowEffect={{
						rotate: 0,
						stretch: 0,
						depth: 100,
						modifier: 2,
						slideShadows: false,
					}}
					pagination={{
						el: ".swiper-pagination",
						clickable: true,
						dynamicBullets: isDynamic,
					}}
				>
					{content}
					<div className="swiper-controller w-full h-full">
						{/* right */}
						<div
							className="swiper-button-prev outline-none  group"
							onKeyDown={(e) => {
								if (e.key === "Enter") {
									document.querySelector(".swiper-button-prev").click();
								}
							}}
							tabIndex={0}
						>
							<ChevronsRight className="w-full h-full text-[#D3D3D3] hover:text-blue active:brightness-75 transition duration-200 ease-in-out !transform-none group-focus-visible:text-lightBlue " />
						</div>

						<div className="swiper-pagination " />

						{/* left */}
						<div
							className="swiper-button-next  outline-none group "
							tabIndex={0}
							onKeyDown={(e) => {
								if (e.key === "Enter") {
									document.querySelector(".swiper-button-next").click();
								}
							}}
						>
							<ChevronsLeft className="w-full h-full text-[#D3D3D3] hover:text-blue active:brightness-75 transition duration-200 ease-in-out !transform-none group-focus-visible:text-lightBlue " />
						</div>
					</div>
				</Swiper>
			</div>
		</div>
	);
}
