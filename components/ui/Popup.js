import SettingsActions from "./SettingsActions";
import FocusTrap from "./FocusTrap";
import clsx from "clsx";
import Close from "./Close";

export default function Popup({
	checkAlreadyExists,
	isDisabled,
	data,
	setData,
	content,
	primaryAction,
	closePopup,
	title,
	className,
}) {
	return (
		<FocusTrap className="w-full h-full absolute inset-0 flex justify-center items-center bg-[#0F172A66] backdrop-blur-sm z-40">
			<div
				className={clsx(
					"relative bg-white w-fit h-fit max-h-full overflow-y-auto rounded-3xl shadow-popup flex py-8 ~px-4/8 border border-line",
					className
				)}
			>
				<Close action={closePopup} />
				<div className="w-full h-full flex flex-col justify-between gap-6 ">
					<div className="flex flex-col gap-10">
						<h1 className="text-ml font-semibold text-dark truncate">{title}</h1>

						{content({ data, setData, checkAlreadyExists })}
					</div>
					<div className="w-full flex items-center justify-end">
						<SettingsActions
							isDisabled={isDisabled}
							primaryText="הוסף"
							secondaryText="ביטול"
							primaryAction={primaryAction}
							secondaryAction={closePopup}
						/>
					</div>
				</div>
			</div>
		</FocusTrap>
	);
}
