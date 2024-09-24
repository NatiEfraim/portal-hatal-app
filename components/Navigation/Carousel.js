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

export default function Carousel() {
	const [query, setQuery] = useState("");
	const [slides, setSlides] = useState([
		{
			id: 1,
			title: "1",
			description: "הנפקת אישורי סיווג לתעשיות",
			image: "/assets/images/slider/placeholder.png",
			url: "https://www.google.com",
		},
		{
			id: 2,
			title: "2",
			description: "הנפקת אישורי סיווג לתעשיות",
			image: "/assets/images/slider/placeholder.png",
			url: "https://www.google.com",
		},
		{
			id: 3,
			title: "3",
			description: "הנפקת אישורי סיווג לתעשיות",
			image: "/assets/images/slider/placeholder.png",
			url: "https://www.google.com",
		},
		{
			id: 4,
			title: "4",
			description: "הנפקת אישורי סיווג לתעשיות",
			image: "/assets/images/slider/placeholder.png",
			url: "https://www.google.com",
		},
		{
			id: 5,
			title: "5",
			description: "הנפקת אישורי סיווג לתעשיות",
			image: "/assets/images/slider/placeholder.png",
			url: "https://www.google.com",
		},
		{
			id: 6,
			title: "6",
			description: "הנפקת אישורי סיווג לתעשיות",
			image: "/assets/images/slider/placeholder.png",
			url: "https://www.google.com",
		},
		{
			id: 7,
			title: "7",
			description: "הנפקת אישורי סיווג לתעשיות",
			image: "/assets/images/slider/placeholder.png",
			url: "https://www.google.com",
		},
		{
			id: 8,
			title: "8",
			description: "הנפקת אישורי סיווג לתעשיות",
			image: "/assets/images/slider/placeholder.png",
			url: "https://www.google.com",
		},
		{
			id: 10,
			title: "10",
			description: "הנפקת אישורי סיווג לתעשיות",
			image: "/assets/images/slider/placeholder.png",
			url: "https://www.google.com",
		},
		{
			id: 11,
			title: "11",
			description: "הנפקת אישורי סיווג לתעשיות",
			image: "/assets/images/slider/placeholder.png",
			url: "https://www.google.com",
		},

		{
			id: 12,
			title: "test",
			description: "הנפקת אישורי סיווג לתעשיות",
			image: "/assets/images/slider/placeholder.png",
			url: "https://www.google.com",
		},
		{
			id: 13,
			title: "13",
			description: "רועי סחייק ביותר סופר דופר הגדול הטכנולוגית של זרוע הייבשה",

			image: "/assets/images/slider/placeholder.png",
			url: "https://www.google.com",
		},
	]);
	const swiperRef = useRef(null);
	const initialSlideIndex = Math.floor(slides.length / 2);

	function searchSlide(query) {
		const matchingSlide = slides.findIndex(
			(slide) =>
				slide.title.toLowerCase().includes(query.toLowerCase()) ||
				slide.description.toLowerCase().includes(query.toLowerCase())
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
	useEffect(() => {
		if (!query) return;
		searchSlide(query);
	}, [query]);

	const cards = slides?.map((slide) => (
		<SwiperSlide key={slide?.id}>
			{({ isActive, isNext, isPrev, isVisible }) => (
				<Card
					{...slide}
					className={clsx("", {
						"opacity-100": isActive,
						"opacity-80": isNext || isPrev,
						"opacity-60 ": !isActive && !isNext && !isPrev,
					})}
				/>
			)}
		</SwiperSlide>
	));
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
					pagination={{ el: ".swiper-pagination", clickable: true }}
				>
					{cards}
					<div className="swiper-controller">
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
							<ChevronsRight className="w-full h-full text-[#D3D3D3] hover:text-blue active:brightness-75 transition-all duration-200 ease-in-out !transform-none group-focus-visible:text-lightBlue " />
						</div>
						<div className="swiper-pagination" />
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
							<ChevronsLeft className="w-full h-full text-[#D3D3D3] hover:text-blue active:brightness-75 transition-all duration-200 ease-in-out !transform-none group-focus-visible:text-lightBlue " />
						</div>
					</div>
				</Swiper>
			</div>
		</div>
	);
}
