import { X } from "lucide-react";
import React, { useEffect, useState } from "react";
import Button from "./Button";
import SettingsActions from "./SettingsActions";
import FocusTrap from "./FocusTrap";
import clsx from "clsx";

export default function Popup({
	initialData,
	checkAlreadyExists,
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
					"relative bg-white w-fit  h-fit rounded-2xl shadow-popup flex overflow-hidden p-8",
					className
				)}
			>
				<Button
					title="close button"
					onClick={closePopup}
					className="focus-visible:outline absolute left-2 top-3 !p-0 !rounded-full focus-visible:outline-lightBlue"
				>
					<X className="w-8 h-8 text-gray  outline-none " />
				</Button>
				<div className="w-full h-full flex flex-col justify-between gap-6">
					<div className="flex flex-col gap-10">
						<h1 className="text-lg font-semibold">{title}</h1>

						{content({ data, setData, checkAlreadyExists, initialData })}
					</div>
					<div className="w-full flex items-center justify-start">
						<SettingsActions
							isDisabled={!data?.full_name && !data?.personal_number}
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
