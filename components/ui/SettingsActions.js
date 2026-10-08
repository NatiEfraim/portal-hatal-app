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
			{/* the secondary button is optional: "ביטול" appears only with unsaved changes */}
			{secondaryText && (
				<Button
					tabIndex={0}
					className="text-dark border border-line bg-white text-base font-medium px-5"
					onClick={secondaryAction}
				>
					{secondaryText}
				</Button>
			)}
			<Button
				tabIndex={isDisabled ? -1 : 0}
				disabled={isDisabled}
				className={clsx(
					"text-white bg-blue text-base font-medium whitespace-nowrap px-5 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.7)]",
					className
				)}
				onClick={primaryAction}
			>
				{primaryText}
			</Button>
		</div>
	);
}
