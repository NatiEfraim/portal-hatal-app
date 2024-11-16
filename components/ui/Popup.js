import { X } from "lucide-react";
import React, { useEffect, useState } from "react";
import Button from "./Button";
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
	handleAdd,
	closePopup,
	title,
	className,
}) {
	return (
		<FocusTrap className="w-full h-full absolute  inset-0 flex justify-center  items-center bg-[#00000040] backdrop-blur-sm   z-40  ">
			<div
				className={clsx(
					"relative bg-white w-fit  h-fit rounded-2xl shadow-popup flex overflow-hidden py-8 ~px-4/8",
					className
				)}
			>
				<Close action={closePopup} />
				<div className="w-full h-full flex flex-col justify-between gap-6">
					<div className="flex flex-col gap-10">
						<h1 className="text-lg font-semibold truncate">{title}</h1>

						{content({ data, setData, checkAlreadyExists })}
					</div>
					<div className="w-full flex items-center justify-start">
						<SettingsActions
							isDisabled={isDisabled}
							primaryText="הוסף"
							secondaryText="ביטול"
							primaryAction={() => {
								handleAdd();
								closePopup();
							}}
							secondaryAction={closePopup}
						/>
					</div>
				</div>
			</div>
		</FocusTrap>
	);
}
