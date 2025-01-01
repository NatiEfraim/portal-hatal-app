import Input from "@components/ui/Input";
import { v4 as uuidv4 } from "uuid";
import Icons from "./Icons";
import { toast } from "react-toastify";
import { initialHeaderData } from "@utils/data";
import { useState } from "react";
import SettingsActions from "@components/ui/SettingsActions";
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
	function handleAdd(e) {
		if (data?.icons?.length >= 4) return;

		const file = e.target.files[0];
		const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
		if (file) {
			if (!allowedTypes.includes(file.type)) {
				toast.error("התמונה חייבת להיות מסוג: jpeg, png, jpg.");
				return;
			}

			const previewURL = URL.createObjectURL(file);

			const newIcon = {
				image: file,
				preview: previewURL,
				position: data.icons.length + 1,
				id: uuidv4(),
			};
			setData((prevData) => ({
				...prevData,
				icons: [...prevData.icons, newIcon], // Append the new icon
			}));
		}
	}
	console.log("data", data);
	function handleDelete(id) {
		setData((prevData) => {
			const updatedIcons = prevData?.icons
				?.filter((icon) => {
					if (icon?.id === id && icon?.preview) {
						URL.revokeObjectURL(icon.preview);
					}
					return icon?.id !== id;
				})
				?.map((icon, index) => ({
					...icon,
					position: index + 1,
				}));

			return { ...prevData, icons: updatedIcons };
		});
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
							ובעזרת גרירה לשנות את הסדר.
						</p>
					</div>
					<Icons
						data={data?.icons}
						handleDelete={handleDelete}
						handleAdd={handleAdd}
						limit={limit}
					/>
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
