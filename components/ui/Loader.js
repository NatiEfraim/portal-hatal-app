"use client";

import * as animationData from "./loadingAnimation.json";
import Lottie from "lottie-react";

export default function Loader({ errors }) {
	return (
		<div className="w-full h-full fixed inset-0 flex justify-center items-center z-50">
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
