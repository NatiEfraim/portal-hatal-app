import Button from "./Button";

export default function SettingsActions({
	isDisabled,
	primaryAction,
	secondaryAction,
	hasChanges,
}) {
	return (
		<div className="w-full  flex gap-2 justify-end  ">
			<Button
				className="text-lightGray border-[1.5px] border-[#F1F1F1] bg-white  text-m font-medium hover:brightness-95 transition duration-500 ease "
				onClick={secondaryAction}
			>
				{hasChanges ? "ביטול" : "סגור"}
			</Button>
			<Button
				disabled={isDisabled}
				className="text-white bg-blue text-m font-medium hover:brightness-90 transition duration-500 ease whitespace-nowrap "
				onClick={primaryAction}
			>
				שמור שינויים
			</Button>
		</div>
	);
}
