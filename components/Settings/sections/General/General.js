import SettingsActions from "@components/ui/SettingsActions";
import Editor from "./Editor";
import { useState } from "react";
import { initialEditorData } from "@utils/data";

export default function General() {
	const [text, setText] = useState(initialEditorData);
	console.log("text", text);

	const hasChanges = false;
	return (
		<div className="flex-1 flex flex-col justify-between gap-5  last:pb-3">
			<div className="w-full h-full flex flex-col">
				<label className="text-lightGray w-fit text-base">
					עריכת מלל העמוד הראשי
				</label>
				<span className="w-fit text-blue">
					ניתן לבחור צבעים מבין רשימת הצבעים, צבע לבן יופיע שחור בעריכה וישתנה
					ללבן בעת שמירת השינויים.
				</span>
				<Editor text={text} setText={setText} />
			</div>
			<SettingsActions
				isDisabled={!hasChanges}
				primaryText="שמור שינויים"
				secondaryText={hasChanges ? "ביטול" : "סגור"}
				// primaryAction={primaryAction}
				// secondaryAction={secondaryAction}
			/>
		</div>
	);
}
