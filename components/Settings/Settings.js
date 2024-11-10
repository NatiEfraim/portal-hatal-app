import clsx from "clsx";
import { SettingsIcon, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Link, SlidersHorizontal, UsersRound } from "lucide-react";
import Button from "../ui/Button";
import General from "./sections/General";
import Admins from "./sections/Admins";
import Websites from "./sections/Websites";

export default function Settings({
	editMode,
	settingsRef,
	closePopup,
	user,
	rahtal,
	admins,
	websites,
	getRahtal,
	getAdmins,
	getWebsites,
}) {
	const [selected, setSelected] = useState(1);
	// TODO: make this into a wrapper componeent
	useEffect(() => {
		if (editMode) {
			const container = settingsRef.current;
			const focusableElements = Array.from(
				container.querySelectorAll(
					'button:not([disabled]):not([tabIndex="-1"]), input:not([disabled]):not([tabIndex="-1"]):not(.hidden), [tabindex]:not([tabindex="-1"])'
				)
			);
			console.log("focusable elements: ", focusableElements);

			const firstElement = focusableElements[0];
			const lastElement = focusableElements[focusableElements.length - 1];

			const handleTabKeyPress = (event) => {
				if (event.key === "Tab") {
					if (event.shiftKey && document.activeElement === firstElement) {
						event.preventDefault();
						lastElement.focus();
					} else if (
						!event.shiftKey &&
						document.activeElement === lastElement
					) {
						event.preventDefault();
						firstElement.focus();
					}
				}
			};

			document.addEventListener("keydown", handleTabKeyPress);
			return () => {
				document.removeEventListener("keydown", handleTabKeyPress);
			};
		}
	}, [editMode, selected]);
	const sections = [
		{
			id: 1,
			title: "כללי",
			shortTitle: "כללי",
			icon: <SlidersHorizontal className="w-6 h-6 " />,
			page: General,
			nameId: "rahtal",
			data: rahtal,
			getData: getRahtal,
		},
		{
			id: 2,
			title: "מנהלי מערכת",
			shortTitle: "מנהלים",
			icon: <UsersRound className="w-6 h-6 " />,
			page: Admins,
			nameId: "admins",
			data: admins,
			getData: getAdmins,
		},
		{
			id: 3,
			title: "ניהול קישורים",
			shortTitle: "קישורים",
			icon: <Link className="w-6 h-6 " />,
			page: Websites,
			nameId: "websites",
			data: websites,
			getData: getWebsites,
		},
	];

	const selectedSection = sections?.find((section) => section?.id === selected);
	// TODO: create focus trap for settings and create popups
	return (
		<div className="bg-white min-w-[425px]  w-4/5 h-[90%] max-h-[1031px] rounded-2xl overflow-hidden shadow-popup flex  bg-clip-border  ">
			{/* Menu */}
			<div className="bg-settingsBg z-10  h-full whitespace-nowrap min-w-[57px] w-fit settings__sidebar-clamp max-w-[356px]  settings__sidebar-clamp text-black px-2 py-6  border-l border-gray  ">
				<div className="flex flex-col w-full h-full gap-14 overflow-y-auto scroll-smooth">
					<div className="flex gap-2 items-center justify-center settingsMenuShort:justify-start leading-none">
						<SettingsIcon className="w-8 h-8" />
						<h1 className="font-semibold text-dark text-lg hidden settingsMenuShort:block">
							הגדרות
						</h1>
					</div>
					<div className="w-full  h-full ">
						<nav className="w-full flex flex-col items-center justify-center settingsMenuShort:items-start gap-6 px-1">
							{sections?.map((section) => (
								<button
									type="button"
									className={clsx(
										"py-3 px-2 w-full   text-dark rounded-lg outline-none focus-visible:outline focus-visible:outline-lightBlue z-20",
										{
											"text-white bg-blue font-medium pointer-events-none outline-none  ":
												selected === section?.id,
										}
									)}
									key={section?.id}
									onClick={() => setSelected(section?.id)}
								>
									<div className=" w-full flex items-center justify-center settingsMenuShort:justify-start gap-2 cursor-pointer  ">
										{section?.icon}
										<h2 className="w-[136px] text-right text-m hidden settingsMenuNormal:block  truncate ">
											{section?.title}
										</h2>
										<h2 className="text-m hidden settingsMenuShort:block settingsMenuFold:hidden settingsMenuNormal:hidden">
											{section?.shortTitle}
										</h2>
									</div>
								</button>
							))}
						</nav>
					</div>
				</div>
			</div>
			{/* content */}
			<section className="relative   text-dark  flex-1 h-full settings__section-clamp pt-10  max-h-[1031px] scroll overflow-y-auto scroll-smooth   ">
				<Button
					title="close button"
					onClick={closePopup}
					className="focus-visible:outline absolute left-5 top-5 !p-0 !rounded-full focus-visible:outline-lightBlue  "
				>
					<X className="w-8 h-8 text-gray  outline-none " />
				</Button>
				<div className="w-full h-full flex flex-col gap-12 ">
					<h2 className="text-lg text-dark font-semibold ">
						{selectedSection?.title}
					</h2>

					{selected && (
						<selectedSection.page
							{...{ [selectedSection?.nameId]: selectedSection?.data }}
							closePopup={closePopup}
							user={user}
							getData={selectedSection?.getData}
						/>
					)}
				</div>
			</section>
		</div>
	);
}
