"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";

export default function ImageWithFallback({ src, alt, fallBack, ...props }) {
	const [image, setImage] = useState(() => {
		if (src instanceof File) {
			return URL.createObjectURL(src);
		}
		return src || fallBack;
	});

	useEffect(() => {
		if (src instanceof File) {
			const objectURL = URL.createObjectURL(src);
			setImage(objectURL);

			// Clean up the object URL to prevent memory leaks
			return () => {
				URL.revokeObjectURL(objectURL);
			};
		}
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
