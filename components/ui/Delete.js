import { Trash2 } from "lucide-react";
import React from "react";
import Button from "./Button";
import clsx from "clsx";

export default function Delete({
	uuid,
	handleDelete,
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
				"group  hover:bg-red  transition-colors ease-in-out duration-300",
				buttonClassName
			)}
			title="Delete Button"
			disabled={isDisabled}
			onClick={() => handleDelete(uuid)}
		>
			<Trash2
				className={clsx(
					"text-red w-6 h-6 settingsMenuNormal:w-8 settingsMenuNormal:h-8 group-hover:text-white transition-colors ease-in-out duration-300 ",
					iconClassName
				)}
			/>
		</Button>
	);
}
