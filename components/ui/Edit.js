import { SquarePen } from "lucide-react";
import Button from "./Button";
import clsx from "clsx";

export default function Edit({
	uuid,
	tabIndex,
	buttonClassName,
	iconClassName,
	isDisabled,
}) {
	return (
		<Button
			type="button"
			tabIndex={tabIndex}
			className={clsx(
				"group  hover:bg-red  transition-colors ease-in-out duration-300",
				buttonClassName
			)}
			title="Edit Button"
			disabled={isDisabled}
			// onClick={() => handleDelete(uuid)}
		>
			<SquarePen
				className={clsx(
					"text-red group-hover:text-white transition-colors ease-in-out duration-300 ",
					iconClassName
				)}
			/>
		</Button>
	);
}
