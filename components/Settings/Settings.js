import clsx from "clsx";
import { Quote, SettingsIcon, Sparkles } from "lucide-react";
import { useState } from "react";

import { Link, SlidersHorizontal, UsersRound } from "lucide-react";

import FocusTrap from "@components/ui/FocusTrap";

import Admins from "./sections/Admins/Admins";
import Websites from "./sections/Websites/Websites";
import Close from "@components/ui/Close";
import Rahtal from "./sections/Rahtal/Rahtal";
import General from "./sections/General/General";
import Header from "./sections/Header/Header";
import Popup from "@components/ui/Popup";
import ConfirmPopup from "./ConfirmPopup";

export default function Settings({
	user,
	header,
	general,
	rahtal,
	admins,
	websites,
	updateHeader,
	updateGeneral,
	updateRahtal,
	updateAdmins,
	updateWebsites,
	adminMenu,
	closePopup,
}) {
	const [selected, setSelected] = useState(1);
	const [sectionHasChanges, setSectionHasChanges] = useState(false);
	const [confirmation, setConfirmation] = useState(null);

	const sections = [
		{
			id: 1,
			title: "כותרת ראשית",
			shortTitle: "כותרת",
			icon: <Sparkles className="w-6 h-6 " />,
			page: Header,
			nameId: "header",
			data: header,
			updateData: updateHeader,
		},
		{
			id: 2,
			title: "כללי",
			shortTitle: "כללי",
			icon: <Quote className="w-6 h-6 " />,
			page: General,
			nameId: "general",
			data: general,
			updateData: updateGeneral,
		},
		{
			id: 3,
			title: 'ראש החט"ל',
			shortTitle: 'רחט"ל',
			icon: <SlidersHorizontal className="w-6 h-6 " />,
			page: Rahtal,
			nameId: "rahtal",
			data: rahtal,
			updateData: updateRahtal,
		},
		{
			id: 4,
			title: "מנהלי מערכת",
			shortTitle: "מנהלים",
			icon: <UsersRound className="w-6 h-6 " />,
			page: Admins,
			nameId: "admins",
			data: admins,
			updateData: updateAdmins,
		},
		{
			id: 5,
			title: "ניהול קישורים",
			shortTitle: "קישורים",
			icon: <Link className="w-6 h-6 " />,
			page: Websites,
			nameId: "websites",
			data: websites,
			updateData: updateWebsites,
		},
	];

	function handleSectionChange(id) {
		if (sectionHasChanges) {
			setConfirmation(id);
		} else {
			changeSection(id);
		}
	}

	function changeSection(id) {
		setConfirmation(null);
		setSectionHasChanges(false);
		setSelected(id);
	}
	const selectedSection = sections?.find((section) => section?.id === selected);
	return (
		<>
			{confirmation && (
				<ConfirmPopup
					selectedSection={selectedSection}
					primaryAction={() => changeSection(confirmation)}
					closePopup={() => setConfirmation(null)}
				/>
			)}
			<FocusTrap
				className="absolute inset-0 flex justify-center items-center backdrop-blur-sm   z-40"
				dependencies={[selected, adminMenu]}
			>
				<div className="bg-white min-w-[425px]  w-4/5 h-[90%] max-h-[1031px] rounded-2xl overflow-hidden shadow-popup flex  bg-clip-border  ">
					{/* Menu */}
					<div className="bg-settingsBg z-10  h-full whitespace-nowrap min-w-[57px] !w-fit settings__sidebar-clamp max-w-[360px]  settings__sidebar-clamp text-black px-2 py-6  border-l border-gray  ">
						<div className="flex flex-col w-full h-full gap-14 overflow-y-auto scroll-smooth overscroll-contain">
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
													"text-white bg-blue font-medium pointer-events-none outline-none   ":
														selected === section?.id,
												}
											)}
											key={section?.id}
											onClick={() => handleSectionChange(section?.id)}
										>
											<div className=" w-full flex items-center justify-center settingsMenuShort:justify-start gap-2 cursor-pointer  ">
												{section?.icon}
												<h2 className="w-[136px] text-right text-m hidden settingsMenuNormal:block   ">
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
					<section
						className="relative w-full h-full   text-dark  flex-1  settings__section-clamp pt-10  max-h-[1031px] overflow-y-auto  scroll-smooth overscroll-contain  "
						id="settings-section"
					>
						<div className="w-full h-full flex flex-col gap-10 ">
							<Close action={closePopup} />
							<h2 className="text-lg text-dark font-semibold ">
								{selectedSection?.title}
							</h2>

							{selected && (
								<selectedSection.page
									key={JSON.stringify(selectedSection?.data)}
									{...{ [selectedSection?.nameId]: selectedSection?.data }}
									closePopup={closePopup}
									user={user}
									updateData={selectedSection?.updateData}
									setSectionHasChanges={setSectionHasChanges}
								/>
							)}
						</div>
					</section>
				</div>
			</FocusTrap>
		</>
	);
}
