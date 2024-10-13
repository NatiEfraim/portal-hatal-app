"use client";
import clsx from "clsx";

export default function Button({ children, className, ...rest }) {
	return (
		<button
			{...rest}
			className={clsx(
				"flex items-center justify-center text-center py-2 px-4 font-main  rounded-lg  disabled:opacity-40 disabled:cursor-not-allowed  cursor-pointer focus-visible:outline-lightBlue outline-offset-1  outline-none ",
				className
			)}
		>
			{children}
		</button>
	);
}
