"use client";

import dynamic from "next/dynamic";
import * as animationData from "./loadingAnimation.json";
import Lottie from "lottie-react";
// TODO: fix lottie backdrop bug
export default function Loader({ errors }) {
	return (
		<div className="w-full h-full absolute inset-0 flex flex-col justify-center items-center  backdrop-blur-sm  z-50">
			<div className="min-w-[512px] min-h-[512px] ">
				<Lottie
					animationData={animationData}
					loop
					autoplay
					speed={2}
				/>
			</div>
			<p className=" spinner__error-clamp  text-red text-ml">{errors}</p>
		</div>
	);
}
