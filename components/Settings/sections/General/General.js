import SettingsActions from "@components/ui/SettingsActions";
import Editor from "./Editor";
import { useState } from "react";
import { initialGeneralData } from "@utils/data";

export default function General({ general, updateData, closePopup }) {
	// TODO: change from dummy data to server data
	const [text, setText] = useState(initialGeneralData);

	const hasChanges =
		JSON.stringify(text) !== JSON.stringify(initialGeneralData);

	async function primaryAction() {
		await updateData(text);
	}

	return (
		<div className="flex-1 flex flex-col justify-between gap-5  last:pb-3">
			<div className="w-full h-full flex flex-col gap-4">
				<div className="flex flex-col">
					<h2 className="text-lightGray w-fit text-base">
						עריכת מלל העמוד הראשי
					</h2>
					<p className="w-fit text-blue text-sm">
						ניתן לבחור צבעים מבין רשימת הצבעים, צבע לבן יופיע שחור בעריכה וישתנה
						ללבן בעת שמירת השינויים.
					</p>
				</div>
				<Editor text={text} setText={setText} />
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
