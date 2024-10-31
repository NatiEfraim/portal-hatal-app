"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";

export default function ImageWithFallback({ src, alt, fallBack, ...props }) {
	const [image, setImage] = useState(src || fallBack);

	useEffect(() => {
		setImage(src || fallBack);
	}, [src, fallBack]);

	return (
		<Image
			alt={alt}
			onError={() => {
				setImage(fallBack);
			}}
			src={image}
			{...props}
		/>
	);
}
