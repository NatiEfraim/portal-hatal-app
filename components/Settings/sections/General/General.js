import SettingsActions from "@components/ui/SettingsActions";

import { useState } from "react";
import Editor from "./Editor/Editor";
import Header from "./Header/Header";
import { initialGeneralData } from "@utils/data";

export default function General({ general, updateData, closePopup }) {
	const [data, setData] = useState(initialGeneralData);
	console.log("data", data);

	const hasChanges =
		JSON.stringify(data) !== JSON.stringify(initialGeneralData);

	async function primaryAction() {
		await updateData(data);
	}

	return (
		<div className="flex-1 flex flex-col justify-between gap-5  last:pb-3   ">
			<div
				className=" w-full h-full  overflow-y-auto overscroll-contain scroll-smooth scrollbar pr-4 "
				dir="ltr"
			>
				<div className=" w-full h-full flex flex-col gap-4" dir="rtl">
					<Header data={data} setData={setData} />
					<Editor data={data?.hero} setData={setData} />
				</div>
			</div>

			<SettingsActions
				isDisabled={!hasChanges}
				primaryText="שמור שינויים"
				secondaryText={"סגור"}
				primaryAction={primaryAction}
				secondaryAction={() => closePopup()}
			/>
		</div>
	);
}
