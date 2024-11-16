import { validateField } from "@utils/validate";
import clsx from "clsx";
import React from "react";

export default function Input({
	type,
	id,
	name,
	label,
	handleChange,
	placeholder,
	value = "",
	validate,
	required = false,
	pattern,
	max,
	min,
	dir,
	disabled = false,
	readOnly = false,
	className,
	errors,
	setErrors,
	tabIndex = 0,
}) {
	function handleBlur() {
		const error = validateField(required, value, pattern);
		setErrors((prevErrors) => ({
			...prevErrors,
			[name]: error,
		}));
	}
	return (
		<div className="w-full ">
			{label && (
				<label
					htmlFor={id}
					className="text-blue text-m whitespace-nowrap"
				>
					{label}
				</label>
			)}
			<input
				type={type}
				id={id}
				name={name}
				onChange={handleChange}
				onBlur={() => {
					if (!validate) return;
					handleBlur();
				}}
				tabIndex={tabIndex}
				dir={dir}
				value={value}
				placeholder={placeholder}
				required={required}
				readOnly={readOnly}
				disabled={disabled}
				className={clsx(
					"border border-blue focus-visible:outline  read-only:!outline-none focus-visible:outline-lightBlue -outline-offset-1 text-right rounded-lg w-full outline-none  px-3 py-2 placeholder:font-normal placeholder:text-m leading-none truncate",
					className,
					{ "outline-red": errors?.name },
					{ "bg-gray bg-opacity-20": readOnly && !value }
				)}
				autoComplete="off"
			/>
		</div>
	);
}
