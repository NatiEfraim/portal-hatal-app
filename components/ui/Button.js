"use client";
import clsx from "clsx";

export default function Button({ children, className, ...rest }) {
	return (
		<button
			{...rest}
			className={clsx(
				"relative group flex items-center justify-center text-center py-2 px-4 font-main rounded-xl disabled:opacity-50 disabled:pointer-events-none cursor-pointer focus-visible:outline-lightBlue outline-offset-2 outline-none whitespace-nowrap overflow-hidden transition-colors duration-200",
				className
			)}
		>
			<span className="absolute w-full h-full top-0 left-0 bg-black opacity-0 z-10 transition-opacity duration-200 group-hover:opacity-[0.06]" />
			{children}
		</button>
	);
}
