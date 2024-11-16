"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";

export default function ImageWithFallback({ src, alt, fallBack, ...props }) {
	const [image, setImage] = useState(
		src instanceof Blob ? URL.createObjectURL(src) : src || fallBack
	);

	useEffect(() => {
		setImage(src instanceof Blob ? URL.createObjectURL(src) : src || fallBack);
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
