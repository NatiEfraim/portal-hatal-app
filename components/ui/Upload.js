import { Trash2, UploadIcon } from "lucide-react";
import React from "react";
import Button from "./Button";
import clsx from "clsx";

export default function Upload({
	uuid,
	handleUpload,
	isDisabled,
	buttonClassName,
	iconClassName,
	tabIndex,
}) {
	return (
		<Button
			type="button"
			tabIndex={tabIndex}
			className={clsx(
				"group  hover:bg-blue transition-colors ease-in-out duration-300",
				buttonClassName
			)}
			title="Upload Button"
			disabled={isDisabled}
			onClick={() => handleUpload()}
		>
			<UploadIcon
				className={clsx(
					"text-blue group-hover:text-white transition-colors ease-in-out duration-300 ",
					iconClassName
				)}
			/>
		</Button>
	);
}
