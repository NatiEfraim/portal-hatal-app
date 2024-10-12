import clsx from "clsx";
import { SettingsIcon, X } from "lucide-react";
import { useState } from "react";
import { settingSections as sections } from "@utils/data";
export default function Settings({ closePopup }) {
	const [selected, setSelected] = useState(1);

	const selectedSection = sections?.find((section) => section?.id === selected);

	return (
		<div className="absolute inset-0 flex justify-center items-center backdrop-blur-sm  z-50 ">
			<div className="relative bg-white w-3/4 h-[90%] max-h-[1031px] rounded-2xl shadow-popup flex overflow-hidden ">
				<X
					className="w-8 h-8 text-gray absolute left-4 top-4 cursor-pointer"
					onClick={closePopup}
				/>
				<div className="bg-settingsBg h-full w-1/4 max-w-[356px] text-black px-6 py-6 border-l border-gray">
					<div className="flex flex-col w-full h-full gap-14">
						<div className="flex gap-2 items-center leading-none">
							<SettingsIcon className="w-8 h-8" />
							<h1 className="font-semibold text-dark text-lg">הגדרות</h1>
						</div>
						<div className="w-full  h-full ">
							<nav className="flex flex-col gap-6">
								{sections?.map((section) => (
									<div
										className={clsx(" py-3 pr-4 text-dark rounded-lg", {
											"text-white bg-blue font-medium pointer-events-none":
												selected === section?.id,
										})}
										key={section?.id}
										onClick={() => setSelected(section?.id)}
									>
										<div className="flex items-center gap-2 cursor-pointer ">
											{section?.icon}
											<h2 className=" text-m">{section?.title}</h2>
										</div>
									</div>
								))}
							</nav>
						</div>
					</div>
				</div>
				<section className="text-dark w-full h-full">
					{selected && selectedSection?.page}
				</section>
			</div>
		</div>
	);
}
