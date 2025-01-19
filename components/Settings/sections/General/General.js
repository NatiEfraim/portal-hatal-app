import SettingsActions from "@components/ui/SettingsActions";
import Editor from "./Editor";
import { useEffect, useState } from "react";
import { normalizeObject } from "@utils/validate";

export default function General({
	general,
	updateData,
	closePopup,
	setSectionHasChanges,
}) {
	const [text, setText] = useState(general);

	const hasChanges =
		JSON.stringify(normalizeObject(text)) !==
		JSON.stringify(normalizeObject(general));
	useEffect(() => {
		setSectionHasChanges(hasChanges);
	}, [hasChanges, setSectionHasChanges]);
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
