import { UploadIcon } from "lucide-react";
import React from "react";
import clsx from "clsx";

export default function Upload({
	fileInputRef,
	handleAdd,
	isDisabled,
	fileId,
	buttonClassName,
	iconClassName,
	tabIndex = 0,
}) {
	return (
		<label
			type="button"
			tabIndex={tabIndex}
			htmlFor={fileId}
			className={clsx(
				"group  hover:bg-blue transition-colors ease-in-out duration-300 cursor-pointer",
				buttonClassName
			)}
			title="Upload Button"
			disabled={isDisabled}
		>
			<UploadIcon
				className={clsx(
					"text-blue group-hover:text-white transition-colors ease-in-out duration-300 ",
					iconClassName
				)}
			/>
			<input
				ref={fileInputRef}
				type="file"
				id={fileId}
				onChange={handleAdd}
				accept="image/jpeg, image/png, image/jpg"
				className="hidden"
			/>
		</label>
	);
}
