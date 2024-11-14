"use client";

import * as animationData from "./loadingAnimation.json";
import dynamic from "next/dynamic";

export default function Loader({ errors }) {
	const Lottie = dynamic(() => import("lottie-react"), { ssr: false });
	return (
		<div className="w-full h-full absolute inset-0 flex justify-center items-center z-50">
			{/* Backdrop Blur */}
			<div className="absolute inset-0 backdrop-blur-sm"></div>

			{/* Loader Animation */}
			<div className=" flex flex-col items-center z-40">
				<div className="min-w-[512px] min-h-[512px]">
					<Lottie
						animationData={animationData}
						loop
						autoplay
						speed={2}
					/>
				</div>
				<p className="spinner__error-clamp text-red text-ml">{errors}</p>
			</div>
		</div>
	);
}
