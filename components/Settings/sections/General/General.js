import ImageButtons from "@components/Settings/ImageButtons";
import ImageWithFallback from "@components/ui/ImageWithFallback";
import SettingsActions from "@components/ui/SettingsActions";

import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";

export default function General({ rahtal, updateData, closePopup }) {
	const [data, setData] = useState(rahtal);
	useEffect(() => {
		setData(rahtal);
	}, [rahtal]);

	const [hasChanges, setHasChanges] = useState(false);
	const fileInputRef = useRef(null);

	useEffect(() => {
		const hasChanges = JSON.stringify(data) === JSON.stringify(rahtal);

		setHasChanges(!hasChanges);
	}, [data, rahtal]);

	function handleInputChange(event) {
		const { name, value } = event?.target;
		setData((prevData) => ({ ...prevData, [name]: value }));
	}
	// TODO: finish this
	function getChangedData() {
		const changedData = {};
		["image", "full_name"].forEach((key) => {
			if (data[key] !== rahtal[key]) {
				changedData[key] = data[key];
			}
		});
		return changedData;
	}
	async function primaryAction() {
		const changedData = getChangedData();

		if (Object.keys(changedData).length > 0) {
			setHasChanges(false);
			try {
				await updateData(changedData, data?.uuid);
			} catch (error) {
				console.error("Update failed:", error);
				toast.error("העדכון נכשל");
				setHasChanges(true);
			}
		}
	}

	function secondaryAction() {
		if (!hasChanges) {
			closePopup();
		} else {
			setData(rahtal);
			setHasChanges(false);
		}
	}

	function handleAdd(event) {
		const file = event.target.files[0];

		if (file) {
			setData((prevData) => ({
				...prevData,
				image: file,
			}));
		}
	}

	function handleDelete() {
		setData((prevData) => ({
			...prevData,
			image: "",
		}));
		if (fileInputRef.current) {
			fileInputRef.current.value = "";
		}
	}
	return (
		<div className="flex-1 flex flex-col justify-between gap-5  last:pb-3">
			<div className="flex flex-col gap-12">
				<div className="w-full settingsMenuNormal:w-4/5  flex flex-col gap-2">
					<div className="flex flex-col leading-tight">
						<label
							htmlFor="full_name"
							className="text-lightGray w-fit text-base"
						>
							שם ראש החט״ל
						</label>

						<span className="text-lightBlue w-fit">
							יש לציין את הדרגה בתחילת השם
						</span>
					</div>
					<div className="flex flex-col screenFold:flex-row screenFold:items-center gap-2">
						<input
							type="text"
							id="full_name"
							name="full_name"
							onChange={handleInputChange}
							value={data?.full_name}
							placeholder='דרגה ושם הרחט"ל'
							className="border border-blue focus-visible:outline focus-visible:outline-lightBlue -outline-offset-1 text-right rounded-lg w-full outline-none  px-6 py-2 placeholder:font-normal placeholder:text-m leading-none text-m"
						/>
					</div>
				</div>
				<div className="flex flex-col gap-4 ">
					<div className="flex flex-col gap-4 shrink-0">
						<p className="text-lightGray text-base w-fit">תמונת הרחט"ל</p>

						<ImageWithFallback
							alt="rahtal settings image"
							width={350}
							height={350}
							draggable={false}
							src={
								data?.image instanceof Blob
									? URL.createObjectURL(data?.image)
									: data?.image || ""
							}
							fallBack={"/assets/images/placeholders/general-placeholder.png"}
							className="w-[350px] h-[350px] !shrink-0 rounded-lg  "
						/>
					</div>
					<ImageButtons
						fileInputRef={fileInputRef}
						textMode="full"
						fileID="image"
						handleAdd={handleAdd}
						handleDelete={handleDelete}
						isDisabled={!data?.image}
						tabIndex={0}
					/>
				</div>
			</div>
			<SettingsActions
				// TODO: check what the intended behaivor should be
				isDisabled={!hasChanges}
				primaryText="שמור שינויים"
				secondaryText={hasChanges ? "ביטול" : "סגור"}
				primaryAction={primaryAction}
				secondaryAction={secondaryAction}
			/>
		</div>
	);
}
