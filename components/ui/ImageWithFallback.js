"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";

export default function ImageWithFallback({ src, alt, fallBack, ...props }) {
	const [error, setError] = useState(false);
	useEffect(() => {
		setError(false);
	}, [src]);

	return (
		<Image
			alt={alt}
			onError={() => setError(true)}
			src={error ? fallBack : src}
			{...props}
		/>
	);
}
