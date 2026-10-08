import Input from "@components/ui/Input";

import { useEffect, useState } from "react";
import SettingsActions from "@components/ui/SettingsActions";
import SortableIcons from "./SortableIcons";
export default function Header({
	header,
	updateData,
	closePopup,
	setSectionHasChanges,
}) {
	const [data, setData] = useState(header);

	const limit = 4;
	const hasChanges = JSON.stringify(data) !== JSON.stringify(header);
	useEffect(() => {
		setSectionHasChanges(hasChanges);
	}, [hasChanges, setSectionHasChanges]);
	async function primaryAction() {
		const updatedData = structuredClone(data);

		updatedData.icons = updatedData.icons.map(({ preview, ...icon }) => icon);

		const changes = Object.keys(updatedData).reduce((acc, key) => {
			if (JSON.stringify(updatedData[key]) !== JSON.stringify(header[key])) {
				acc[key] = updatedData[key];
			}
			return acc;
		}, {});
		const payload = {};

		if (changes?.description !== undefined) {
			payload.updated = {
				...payload.updated,
				description: changes.description,
			};
		}
		if (changes?.icons) {
			const initialIconsIds = header?.icons?.map((icon) => icon?.id);
			const currentIconsIds = changes?.icons?.map((icon) => icon?.id);

			const deletedIcons = initialIconsIds.filter(
				(id) => !currentIconsIds.includes(id)
			);
			if (deletedIcons.length > 0) {
				payload.deleted = deletedIcons;
			}
			const createdIcons = changes?.icons?.filter(
				(icon) => !initialIconsIds.includes(icon.id)
			);
			if (createdIcons.length > 0) {
				payload.created = createdIcons;
			}

			const updatedIcons = changes?.icons
				?.filter((icon) => {
					const initialIcon = header?.icons?.find(
						(existingIcon) => existingIcon.id === icon.id
					);
					return (
						initialIcon &&
						initialIcon.position !== icon.position &&
						!createdIcons.some((newIcon) => newIcon.id === icon.id) &&
						!deletedIcons.includes(icon.id)
					);
				})
				.map(({ image, ...rest }) => rest);

			if (updatedIcons.length > 0) {
				payload.updated = {
					...payload.updated,
					icons: updatedIcons,
				};
			}
		}

		if (Object.keys(payload).length > 0) {
			await updateData(payload);
		}
	}
	function secondaryAction() {
		if (!hasChanges) {
			closePopup();
		} else {
			setData(header);
		}
	}
	//
	function handleInputChange(event) {
		const { value } = event.target;
		setData((prevData) => ({ ...prevData, description: value }));
	}

	return (
		<div className="flex-1 flex flex-col justify-between gap-5  last:pb-3">
			<div className="w-full h-full flex flex-col gap-8">
				<div className="flex flex-col gap-2">
					<div className="leading-tight flex flex-col">
						<label
							htmlFor="description"
							className="text-lightGray w-fit text-base"
						>
							כותרת משנית
						</label>
						<p className="w-fit text-blue text-sm ">
							הכותרת שתופיע מתחת ללוגו פורטל חט״ל
						</p>
					</div>
					<Input
						placeholder="כותרת משנית"
						type="text"
						id="description"
						name="description"
						handleChange={handleInputChange}
						value={data?.description}
						max={35}
						className="!border-blue w-full text-m"
					/>
				</div>
				<div className="flex flex-col gap-2">
					<div className="leading-tight flex flex-col">
						<h2 className="text-lightGray w-fit text-base">סמלים</h2>
						<p className="w-fit text-blue text-sm ">
							בחירת הסמלים שיופיעו בשורת הכותרת. ניתן לבחור עד ארבעה סמלים
							,בגודל מומלץ של <strong>50x50</strong>, ובעזרת גרירה לשנות את
							הסדר.
						</p>
					</div>
					<SortableIcons data={data?.icons} setData={setData} limit={limit} />
				</div>
			</div>
			<SettingsActions
				isDisabled={!hasChanges}
				primaryText="שמור שינויים"
				secondaryText={hasChanges ? "ביטול" : undefined}
				primaryAction={primaryAction}
				secondaryAction={secondaryAction}
			/>
		</div>
	);
}
