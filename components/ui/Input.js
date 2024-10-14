import clsx from "clsx";
import React from "react";

export default function Input({
	type,
	id,
	name,
	handleChange,
	placeholder,
	value,
	required,
	disabled,
	className,
}) {
	return (
		<>
			<input
				type={type}
				id={id}
				name={name}
				onChange={handleChange}
				value={value}
				placeholder={placeholder}
				required={required}
				disabled={disabled}
				className={clsx(
					"border border-blue focus-visible:outline focus-visible:outline-lightBlue -outline-offset-1 rounded-lg w-full outline-none  px-6 py-2 placeholder:font-normal placeholder:text-m",
					className
				)}
				autoComplete="off"
			/>
		</>
	);
}
