import SettingsActions from "@components/ui/SettingsActions";
import Editor from "./Editor";
import { useState } from "react";
import { initialEditorData } from "@utils/data";

export default function General({ general, updateData, closePopup }) {
	const [text, setText] = useState(general);
	console.log("props", closePopup);

	const hasChanges = JSON.stringify(text) !== JSON.stringify(general);

	async function primaryAction() {
		await updateData(text);
	}
	function secondaryAction() {
		if (!hasChanges) {
			closePopup();
		} else {
			setText(general);
		}
	}
	return (
		<div className="flex-1 flex flex-col justify-between gap-5  last:pb-3">
			<div className="w-full h-full flex flex-col gap-4">
				<div className="flex flex-col">
					<h2 className="text-lightGray w-fit text-base">
						עריכת מלל העמוד הראשי
					</h2>
					<p className="w-fit text-blue">
						ניתן לבחור צבעים מבין רשימת הצבעים, צבע לבן יופיע שחור בעריכה וישתנה
						ללבן בעת שמירת השינויים.
					</p>
				</div>
				<Editor key={JSON.stringify(text)} text={text} setText={setText} />
			</div>
			<SettingsActions
				isDisabled={!hasChanges}
				primaryText="שמור שינויים"
				secondaryText={hasChanges ? "ביטול" : "סגור"}
				primaryAction={primaryAction}
				secondaryAction={secondaryAction}
			/>
		</div>
	);
}
