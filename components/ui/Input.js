import clsx from "clsx";
import React from "react";

export default function Input({
	type,
	nameId,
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
				id={nameId}
				name={nameId}
				onChange={handleChange}
				value={value}
				placeholder={placeholder}
				required={required}
				disabled={disabled}
				className={clsx(
					"border border-blue focus-visible:border-lightBlue rounded-lg w-full outline-none  px-6 py-2",
					className
				)}
			/>
		</>
	);
}
