import axios from "@app/lib/axios";
import Button from "@components/ui/Button";
import ImageWithFallback from "@components/ui/ImageWithFallback";
import Input from "@components/ui/Input";
import SettingsActions from "@components/ui/SettingsActions";

import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "react-toastify";
import ImageButtons from "../ImageButtons";

export default function General({ rahtal, getData, closePopup }) {
	const initialData = useMemo(
		() => ({
			...rahtal,
			display_image: rahtal?.image_url,
		}),
		[rahtal]
	);
	const [data, setData] = useState(initialData);

	const [hasChanges, setHasChanges] = useState(false);
	const fileInputRef = useRef(null);

	async function updateRahtal(changedData) {
		const formData = new FormData();
		for (const key in changedData) {
			formData.append(key, changedData[key]);
		}

		try {
			const response = await axios.post(`/rahtal/${data?.uuid}`, formData);
			if (response) {
				getData();
			}
		} catch (error) {
			console.log("updateRahtalError", error);

			toast.error(error);
		}
	}

	useEffect(() => {
		const hasChanges = JSON.stringify(data) === JSON.stringify(initialData);
		setHasChanges(!hasChanges);
	}, [data, initialData]);

	function handleInputChange(event) {
		const { name, value } = event?.target;
		setData((prevData) => ({ ...prevData, [name]: value }));
	}
	// TODO: finish this
	function getChangedData() {
		const changedData = {};
		["image_url", "full_name"].forEach((key) => {
			if (data[key] !== initialData[key]) {
				changedData[key] = data[key];
			}
		});
		return changedData;
	}
	async function primaryAction() {
		const changedData = getChangedData();

		if (Object.keys(changedData).length > 0) {
			await updateRahtal(changedData);
		}
	}
	function secondaryAction() {
		if (!hasChanges) {
			closePopup();
		} else {
			setData(initialData);
			setHasChanges(false);
		}
	}

	function handleAdd(event) {
		const file = event.target.files[0];

		if (file) {
			const imageUrl = URL.createObjectURL(file);

			setData((prevData) => ({
				...prevData,
				image_url: file,
				display_image: imageUrl,
			}));
		}
	}

	function handleDelete() {
		setData((prevData) => ({
			...prevData,
			image_url: "",
			display_image: "/assets/images/placeholders/general-placeholder.png",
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
						<Input
							type="text"
							id="full_name"
							name="full_name"
							handleChange={handleInputChange}
							value={data?.full_name}
							placeholder='דרגה ושם הרחט"ל'
							required={false}
							validate={false}
							disabled={false}
							className="text-m"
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
							src={data?.display_image || ""}
							fallBack={"/assets/images/placeholders/general-placeholder.png"}
							className="w-[350px] h-[350px] !shrink-0 rounded-lg  "
						/>
					</div>
					<ImageButtons
						fileInputRef={fileInputRef}
						textMode="full"
						fileID="image_url"
						handleAdd={handleAdd}
						handleDelete={handleDelete}
						isDisabled={!data?.image_url}
					/>
				</div>
			</div>
			<SettingsActions
				// TODO: check what the intended behaivor should be
				isDisabled={!hasChanges}
				hasChanges={hasChanges}
				primaryAction={primaryAction}
				secondaryAction={secondaryAction}
			/>
		</div>
	);
}
