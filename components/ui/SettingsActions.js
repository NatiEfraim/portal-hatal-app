import clsx from "clsx";
import Button from "./Button";

export default function SettingsActions({
	isDisabled,
	primaryAction,
	secondaryAction,
	primaryText,
	secondaryText,
	className,
}) {
	return (
		<div className="flex gap-2 justify-end  max-h-[54px]  ">
			<Button
				tabIndex={0}
				className="text-lightGray border-[1.5px] border-[#F1F1F1] bg-white   text-m font-medium  "
				onClick={secondaryAction}
			>
				{secondaryText}
			</Button>
			<Button
				tabIndex={isDisabled ? -1 : 0}
				disabled={isDisabled}
				className={clsx(
					"text-white bg-blue text-m font-medium  whitespace-nowrap",
					className
				)}
				onClick={primaryAction}
			>
				{primaryText}
			</Button>
		</div>
	);
}
