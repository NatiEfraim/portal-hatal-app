import clsx from "clsx";
import { SettingsIcon, X } from "lucide-react";
import { useState } from "react";

import { Link, SlidersHorizontal, UsersRound } from "lucide-react";
import Button from "../ui/Button";
import General from "./sections/General";
import Admins from "./sections/Admins";
import Websites from "./sections/Websites";

export default function Settings({ closePopup, rahtal, admins, websites }) {
	const [selected, setSelected] = useState(1);
	const [hasChanges, setHasChanges] = useState(false);
	const sections = [
		{
			id: 1,
			title: "כללי",
			icon: <SlidersHorizontal className="w-6 h-6" />,
			page: General,
			nameId: "rahtal",
			data: rahtal,
			primaryAction: () => console.log("clicked"),
			secondaryAction: closePopup,
		},
		{
			id: 2,
			title: "מנהלי מערכת",
			icon: <UsersRound className="w-6 h-6" />,
			page: Admins,
			nameId: "admins",
			data: admins,
			primaryAction: () => console.log("clicked"),
			secondaryAction: closePopup,
		},
		{
			id: 3,
			title: "ניהול קישורים",
			icon: <Link className="w-6 h-6" />,
			page: Websites,
			nameId: "websites",
			data: websites,
			primaryAction: () => console.log("clicked"),
			secondaryAction: closePopup,
		},
	];
	console.log("sections", sections);

	const selectedSection = sections?.find((section) => section?.id === selected);

	return (
		<div className="absolute inset-0 flex justify-center items-center backdrop-blur-sm  z-50 ">
			<div className="relative bg-white w-3/4 h-[90%] max-h-[1031px] rounded-2xl shadow-popup flex overflow-hidden ">
				<Button
					onClick={closePopup}
					className="focus-visible:outline absolute left-5 top-5 !p-0 !rounded-full focus-visible:outline-lightBlue  "
				>
					<X className="w-8 h-8 text-gray  outline-none " />
				</Button>
				<div className="bg-settingsBg h-full whitespace-nowrap w-full max-w-[356px] text-black px-6 py-6 border-l border-gray">
					<div className="flex flex-col w-full h-full gap-14">
						<div className="flex gap-2 items-center leading-none">
							<SettingsIcon className="w-8 h-8" />
							<h1 className="font-semibold text-dark text-lg">הגדרות</h1>
						</div>
						<div className="w-full  h-full ">
							<nav className="flex flex-col gap-6">
								{sections?.map((section) => (
									<button
										type="button"
										className={clsx(
											" py-3 pr-4 text-dark rounded-lg outline-none focus-visible:outline focus-visible:outline-lightBlue",
											{
												"text-white bg-blue font-medium pointer-events-none   ":
													selected === section?.id,
											}
										)}
										key={section?.id}
										onClick={() => setSelected(section?.id)}
									>
										<div className="flex items-center gap-2 cursor-pointer ">
											{section?.icon}
											<h2 className=" text-m">{section?.title}</h2>
										</div>
									</button>
								))}
							</nav>
						</div>
					</div>
				</div>
				<section className="text-dark w-full h-full p-12 pb-10  max-h-[1031px] scroll overflow-y-auto">
					<div className="w-full h-full flex flex-col justify-between">
						<h2 className="text-lg text-dark font-semibold mb-12">
							{selectedSection?.title}
						</h2>
						<div className="flex-1">
							{selected && (
								<selectedSection.page
									setHasChanges={setHasChanges}
									{...{ [selectedSection?.nameId]: selectedSection?.data }}
								/>
							)}
						</div>
						<div className="flex gap-2 justify-end mt-5 pb-2">
							<Button
								className="text-lightGray border-[1.5px] border-[#F1F1F1] bg-white  text-m font-medium hover:brightness-95 transition-all duration-500 ease "
								onClick={selectedSection?.secondaryAction}
							>
								ביטול
							</Button>
							<Button
								disabled={!hasChanges}
								className="text-white bg-blue text-m font-medium hover:brightness-90 transition-all duration-500 ease "
								onClick={selectedSection?.primaryAction}
							>
								שמור שינויים
							</Button>
						</div>
					</div>
				</section>
			</div>
		</div>
	);
}
