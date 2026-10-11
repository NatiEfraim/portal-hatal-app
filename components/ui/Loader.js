"use client";

import animationData from "./loadingAnimation.json";
import dynamic from "next/dynamic";

const Lottie = dynamic(() => import("lottie-react").then((m) => m.Lottie), { ssr: false });

export default function Loader({ errors }) {
	return (
		<div className="w-full h-full absolute inset-0 flex justify-center items-center z-[999]">
			{/* Backdrop Blur */}
			<div className="absolute inset-0 backdrop-blur-sm bg-[#00000059]"></div>

			{/* Loader Animation */}
			<div className=" flex flex-col items-center z-40">
				<div className="min-w-[512px] min-h-[512px]">
					<Lottie src={animationData} loop autoplay speed={2} />
				</div>
				<p className="spinner__error-clamp text-red text-ml">{errors}</p>
			</div>
		</div>
	);
}
