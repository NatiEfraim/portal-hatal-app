"use client";

import dynamic from "next/dynamic";
import * as animationData from "./loadingAnimation.json";

export default function Loader({ errors }) {
	const Lottie = dynamic(() => import("lottie-react"), { ssr: false });
	return (
		<div className="absolute inset-0 flex flex-col justify-center items-center  backdrop-blur-sm  z-50">
			<div className="min-w-[512px] min-h-[512px] z-50">
				<Lottie
					animationData={animationData}
					loop
					autoplay
					speed={2}
				/>
			</div>
			<p className="relative spinner__error-clamp  text-red text-ml">
				{errors}
			</p>
		</div>
	);
}
