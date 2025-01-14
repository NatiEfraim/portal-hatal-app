import { useEffect } from "react";
import SettingsActions from "./SettingsActions";
import FocusTrap from "./FocusTrap";
import clsx from "clsx";
import Close from "./Close";

export default function Popup({
	checkAlreadyExists,
	isDisabled,
	popup,
	data,
	setData,
	content,
	primaryAction,
	closePopup,
	title,
	className,
}) {
	useEffect(() => {
		const section = document.getElementById("settings-section");
		if (popup) {
			section.classList.remove("overflow-y-auto");
		} else {
			section.classList.add("overflow-y-auto");
		}
	}, [popup]);
	return (
		<FocusTrap className="w-full h-full absolute  inset-0  flex justify-center  items-center bg-[#00000040] backdrop-blur-sm   z-40   ">
			<div
				className={clsx(
					"relative bg-white w-fit  h-fit max-h-full  overflow-y-auto  rounded-2xl shadow-popup flex  py-8 ~px-4/8",
					className
				)}
			>
				<Close action={closePopup} />
				<div className="w-full h-full flex flex-col justify-between gap-6 ">
					<div className="flex flex-col gap-10">
						<h1 className="text-lg font-semibold truncate">{title}</h1>

						{content({ data, setData, checkAlreadyExists })}
					</div>
					<div className="w-full flex items-center justify-start">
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
