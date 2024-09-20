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
import { useState } from "react";
import Search from "@components/ui/Search";
import clsx from "clsx";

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
			title: "12",
			description: "הנפקת אישורי סיווג לתעשיות",
			image: "/assets/images/slider/placeholder.png",
			url: "https://www.google.com",
		},
		{
			id: 12,
			title: "12",
			description: "הנפקת אישורי סיווג לתעשיות",
			image: "/assets/images/slider/placeholder.png",
			url: "https://www.google.com",
		},
		{
			id: 13,
			title: "13",
			description: "הנפקת אישורי סיווג לתעשיות",
			image: "/assets/images/slider/placeholder.png",
			url: "https://www.google.com",
		},
	]);

	const initialSlideIndex = Math.floor(slides.length / 2);
	const cards = slides?.map((slide, index) => (
		<SwiperSlide key={index}>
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
			<div className="w-1/2">
				<Search />
			</div>
			<div className=" w-full flex-auto">
				<Swiper
					modules={[Navigation, Pagination, EffectCoverflow, Keyboard]}
					grabCursor
					centeredSlides
					loop={true}
					slidesPerView={"auto"}
					spaceBetween={84}
					speed={300}
					keyboard
					onSwiper={(swiper) => console.log("swiper", swiper)}
					initialSlide={initialSlideIndex}
					navigation={{
						nextEl: ".swiper-button-next",
						prevEl: ".swiper-button-prev",
					}}
					effect="coverflow"
					coverflowEffect={{
						rotate: 0,
						stretch: 0,
						depth: 100,
						modifier: 2.5,
						slideShadows: false,
					}}
					pagination={{ clickable: true }}
				>
					{cards}
				</Swiper>
			</div>
		</div>
	);
}
