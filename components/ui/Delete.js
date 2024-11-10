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
}) {
	return (
		<Button
			type="button"
			className={buttonClassName}
			title="Delete Button"
			disabled={isDisabled}
			onClick={() => handleDelete(uuid)}
		>
			<Trash2 className={clsx("text-red", iconClassName)} />
		</Button>
	);
}
