"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import "@styles/links.css";
import Card from "./Card";

const slides = [
	{
		title: "Class",
		description: "הנפקת אישורי סיווג לתעשיות",
		image: "/assets/images/slider/placeholder.png",
		url: "https://www.google.com",
	},
	{
		title: "HATAL",
		description: "הנפקת אישורי סיווג לתעשיות",
		image: "/assets/images/slider/placeholder.png",
		url: "https://www.google.com",
	},
	{
		title: "EMET",
		description: "הנפקת אישורי סיווג לתעשיות",
		image: "/assets/images/slider/placeholder.png",
		url: "https://www.google.com",
	},
	{
		title: "JOHN",
		description: "הנפקת אישורי סיווג לתעשיות",
		image: "/assets/images/slider/placeholder.png",
		url: "https://www.google.com",
	},
	{
		title: "OFIR",
		description: "הנפקת אישורי סיווג לתעשיות",
		image: "/assets/images/slider/placeholder.png",
		url: "https://www.google.com",
	},
	{
		title: "REPHAEL",
		description: "הנפקת אישורי סיווג לתעשיות",
		image: "/assets/images/slider/placeholder.png",
		url: "https://www.google.com",
	},
	{
		title: "ROIE",
		description: "הנפקת אישורי סיווג לתעשיות",
		image: "/assets/images/slider/placeholder.png",
		url: "https://www.google.com",
	},
];

export default () => {
	return (
		<Swiper
			modules={[Navigation, Pagination, EffectCoverflow]}
			effect="coverflow"
			grabCursor
			centeredSlides
			loop
			slidesPerView="auto"
			coverflowEffect={{ rotate: 0, stretch: 0, depth: 100, modifier: 2.5 }}
			pagination={{ el: "swiper__pagination", clickable: true }}
			className="swiper_container"
		>
			{slides?.map((slide, index) => (
				<SwiperSlide
					key={index}
					className="!w-fit"
				>
					{({ isActive, isNext, isPrev, isVisible }) => <Card {...slide} />}
				</SwiperSlide>
			))}
			<div className="slider__controller">
				<div className="swiper__button-prev slider-arrow"></div>
				<div className="swiper__button-next slider-arrow"></div>
				<div className="swiper__pagination"></div>
			</div>
		</Swiper>
	);
};
