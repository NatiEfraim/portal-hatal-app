import Button from "./Button";

export default function SettingsActions({
	isDisabled,
	primaryAction,
	secondaryAction,
	primaryText,
	secondaryText,
}) {
	return (
		<div className="w-full  flex gap-2 justify-end  ">
			<Button
				tabIndex={0}
				className="text-lightGray border-[1.5px] border-[#F1F1F1] bg-white  text-m font-medium hover:brightness-95 transition duration-500 ease "
				onClick={secondaryAction}
			>
				{secondaryText}
			</Button>
			<Button
				tabIndex={isDisabled ? -1 : 0}
				disabled={isDisabled}
				className="text-white bg-blue text-m font-medium hover:brightness-90 transition duration-500 ease whitespace-nowrap"
				onClick={primaryAction}
			>
				{primaryText}
			</Button>
		</div>
	);
}
