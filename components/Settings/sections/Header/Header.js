import Input from "@components/ui/Input";

import { initialHeaderData } from "@utils/data";
import { useState } from "react";
import SettingsActions from "@components/ui/SettingsActions";
import SortableIcons from "./SortableIcons";
export default function Header() {
	// TODO: change from dummy data to server data
	const [data, setData] = useState(initialHeaderData);

	const limit = 4;
	const hasChanges = JSON.stringify(data) !== JSON.stringify(initialHeaderData);

	async function primaryAction() {
		// TODO: dont send preview key
		await updateData(data);
	}
	function secondaryAction() {
		if (!hasChanges) {
			closePopup();
		} else {
			setData(initialHeaderData);
		}
	}
	//
	function handleInputChange(event) {
		const { value } = event.target;
		setData((prevData) => ({ ...prevData, description: value }));
	}
	console.log("data", data);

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
							ובעזרת גרירה לשנות את הסדר.
						</p>
					</div>
					<SortableIcons data={data?.icons} setData={setData} limit={limit} />
				</div>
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
