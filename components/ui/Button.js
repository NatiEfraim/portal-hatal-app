"use client";
import clsx from "clsx";

export default function Button({ children, className, ...rest }) {
	return (
		<button
			{...rest}
			className={clsx(
				"flex items-center justify-center text-center font-main  rounded-lg  disabled:opacity-30 disabled:cursor-not-allowed  cursor-pointer focus-visible:outline-lightBlue outline-offset-1  outline-none",
				className
			)}
		>
			{children}
		</button>
	);
}
