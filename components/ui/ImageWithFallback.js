"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";

export default function ImageWithFallback({ src, alt, fallBack, ...props }) {
	const [image, setImage] = useState(src || fallBack);
	// TODO: comment out customLoader for army
	// const customLoader = ({ src, width, quality }) => {
	// 	if (src === fallBack) return src;
	// 	return `${src}?w=${width}&q=${quality || 75}`;
	// };
	useEffect(() => {
		if (src instanceof Blob) {
			const objectURL = URL.createObjectURL(src);
			setImage(objectURL);
			return () => URL.revokeObjectURL(objectURL);
		}
		setImage(src || fallBack);
	}, [src, fallBack]);

	return (
		<Image
			// loader={customLoader}
			// unoptimized
			alt={alt}
			onError={() => {
				setImage(fallBack);
			}}
			src={image}
			{...props}
		/>
	);
}
