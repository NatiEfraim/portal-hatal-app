"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function ImageWithFallback({ src, alt, fallBack, ...props }) {
	const [image, setImage] = useState(src || fallBack);

	useEffect(() => {
		setImage(src || fallBack);
	}, [src, fallBack]);

	return (
		<Image
			alt={alt}
			onError={(event) => {
				toast.error(`${alt} failed to load`, { toastId: "FailedToLoadImage" });
				setImage(fallBack);
			}}
			src={image}
			{...props}
		/>
	);
}
