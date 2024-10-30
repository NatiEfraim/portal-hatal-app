"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function ImageWithFallback({ src, alt, fallBack, ...props }) {
	const [error, setError] = useState(false);
	useEffect(() => {
		setError(false);
	}, [src]);

	return (
		<Image
			alt={alt}
			onError={(event) => {
				console.log("error", event);

				toast.error(`${alt} failed to load`, { toastId: "FailedToLoadImage" });
				setError(true);
			}}
			src={error ? fallBack : src}
			{...props}
		/>
	);
}
