import Button from "@components/ui/Button";
import Input from "@components/ui/Input";
import SettingsActions from "@components/ui/SettingsActions";
import axios from "axios";
import { ArrowLeftRight, Trash2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "react-toastify";

export default function General({ rahtal, closePopup }) {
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
	// TODO: create GetRahtal, move it to parent and call it after updating
	// async function getRahtal() {
	// 	const formData = new FormData();
	// 	for (const key in changedData) {
	// 		formData.append(key, changedData[key]);
	// 	}

	// 	try {
	// 		const response = axios.post(`/rahtal/${data?.uuid}`, formData);
	// 	} catch (error) {
	// 		console.log("updateRahtalError", error);

	// 		toast.error(error);
	// 	}
	// }
	async function updateRahtal(changedData) {
		const formData = new FormData();
		for (const key in changedData) {
			formData.append(key, changedData[key]);
		}

		try {
			const response = axios.post(`/rahtal/${data?.uuid}`, formData);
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
	function primaryAction() {
		const changedData = getChangedData();

		if (Object.keys(changedData).length > 0) {
			updateRahtal(changedData);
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
	// Rahtal image actions
	function handleAdd(event) {
		const file = event.target.files[0];

		if (file) {
			setData((prevData) => ({ ...prevData, image_url: file }));
			const imageUrl = URL.createObjectURL(file);
			console.log("imageUrl", imageUrl);

			setData((prevData) => ({ ...prevData, display_image: imageUrl }));
		}
	}

	function handleDelete() {
		setData((prevData) => ({
			...prevData,
			image_url: "",
			display_image: "/assets/images/settings_rahtal-placeholder.png",
		}));
		if (fileInputRef.current) {
			fileInputRef.current.value = "";
		}
	}
	return (
		<div className="flex flex-col gap-12">
			<div className="w-full flex flex-col gap-2">
				<div className="flex flex-col leading-tight">
					<label
						htmlFor="full_name"
						className="text-lightGray text-base"
					>
						שם ראש החט״ל
					</label>
					<span className="text-lightBlue">יש לציין את הדרגה בתחילת השם</span>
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
						className="text-m !w-3/4"
					/>
				</div>
			</div>
			<div className="flex flex-col gap-4 ">
				<div className="flex flex-col gap-4 shrink-0">
					<p className="text-lightGray text-base">תמונת הרחט"ל</p>
					<Image
						alt="rahtal image"
						width={338}
						height={374}
						draggable={false}
						src={data?.display_image}
						className="w-[338px] h-[374px] !shrink-0 rounded-lg "
					/>
				</div>
				<div className="flex gap-2">
					<label
						htmlFor="image_url"
						className="flex items-center justify-center text-center py-2 px-4 font-main  rounded-lg  disabled:opacity-40 disabled:cursor-not-allowed  cursor-pointer focus-visible:outline-lightBlue outline-offset-1  outline-none  gap-2 text-white bg-blue text-base font-medium hover:brightness-90 transition-brightness duration-500 ease"
					>
						<ArrowLeftRight className="w-6 h-6" /> החלפת תמונה
						<input
							ref={fileInputRef}
							type="file"
							id="image_url"
							onChange={handleAdd}
							accept="image/*"
							className="hidden"
						/>
					</label>
					<Button
						onClick={handleDelete}
						disabled={!data?.image_url}
						className="gap-2 bg-[#FFF0F0] disabled:opacity-60  text-red text-base font-medium hover:bg-red hover:text-white transition-colors duration-500 ease "
					>
						<Trash2 className="w-6 h-6" /> מחיקת תמונה
					</Button>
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
