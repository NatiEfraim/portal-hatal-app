import { validateField } from "@utils/validate";
import clsx from "clsx";
import React from "react";

export default function Input({
	uuid,
	type,
	id,
	name,
	handleChange,
	placeholder,
	value = "",
	required = false,
	pattern,
	max,
	min,
	dir,
	disabled = false,
	readOnly = false,
	className,
	tabIndex = 0,
}) {
	return (
		<input
			type={type}
			id={id}
			name={name}
			onChange={(e) => handleChange(e, uuid)}
			tabIndex={tabIndex}
			dir={dir}
			value={value ?? ""}
			placeholder={placeholder}
			required={required}
			readOnly={readOnly}
			maxLength={max}
			disabled={disabled}
			className={clsx(
				"border border-line read-only:!border-line disabled:bg-white read-only:!outline-none text-right rounded-xl w-full outline-none px-3 py-2.5 text-dark placeholder:font-normal placeholder:text-base placeholder:text-[#94A3B8] leading-none !truncate transition focus-visible:border-blue focus-visible:ring-4 focus-visible:ring-[#2563EB1F]",
				className,
				{ "bg-gray bg-opacity-20": readOnly && !value }
			)}
			autoComplete="off"
		/>
	);
}
