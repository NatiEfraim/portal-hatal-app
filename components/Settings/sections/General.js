import Button from "@components/ui/Button";
import Input from "@components/ui/Input";
import SettingsActions from "@components/ui/SettingsActions";
import axios from "axios";
import { ArrowLeftRight, Trash2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function General({ rahtal, closePopup }) {
	const initialData = {
		...rahtal,
		display_image: rahtal?.image_url,
	};
	const [data, setData] = useState(initialData);
	const [errors, setErrors] = useState({});
	const [hasChanges, setHasChanges] = useState(false);
	async function updateRahtal(data) {
		const formData = new FormData();
		formData.append("full_name", data?.full_name);
		formData.append("image_url", data?.image_url);

		try {
			const response = axios.post(`/rahtal/${data?.uuid}`, formData);
		} catch (error) {
			console.log("updateRahtalError", error);

			toast.error(error);
		}
	}
	useEffect(() => {
		console.log("data", data);
		console.log("initial data", initialData);

		const hasChanges = JSON.stringify(data) === JSON.stringify(initialData);
		setHasChanges(!hasChanges);
	}, [data, initialData]);

	function handleInputChange(event) {
		const { name, value } = event?.target;
		setData((prevData) => ({ ...prevData, [name]: value }));
	}
	// TODO: finish this
	function primaryAction() {
		// check for errors

		// if no errors
		if (true) {
			updateRahtal(data);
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
		console.log("file", file);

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
						setErrors={setErrors}
						errors={errors}
						placeholder='דרגה ושם הרחט"ל'
						required={true}
						validate={false}
						disabled={false}
						className="text-m !w-3/4"
					/>
					<p className="text-red text-sm font-medium leading-none h-5 min-h-5 whitespace-nowrap">
						{errors["full_name"]}
					</p>
				</div>
			</div>
			<div className="flex flex-col gap-4 ">
				<div className="flex flex-col gap-4 shrink-0">
					<p className="text-lightGray text-base">תמונת הרחט״ל</p>
					<Image
						alt="rahtal image"
						width={338}
						height={374}
						draggable={false}
						src={data?.display_image}
						className="w-[338px] h-[374px] !shrink-0 "
					/>
				</div>
				<div className="flex gap-2">
					<label
						htmlFor="image_url"
						className="flex items-center justify-center text-center py-2 px-4 font-main  rounded-lg  disabled:opacity-40 disabled:cursor-not-allowed  cursor-pointer focus-visible:outline-lightBlue outline-offset-1  outline-none  gap-2 text-white bg-blue text-base font-medium hover:brightness-90 transition-brightness duration-500 ease"
					>
						<ArrowLeftRight className="w-6 h-6" /> החלפת תמונה
						<input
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
				hasChanges={hasChanges}
				primaryAction={primaryAction}
				secondaryAction={secondaryAction}
			/>
		</div>
	);
}
