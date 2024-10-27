import Button from "@components/ui/Button";
import Input from "@components/ui/Input";
import SettingsActions from "@components/ui/SettingsActions";
import { ArrowLeftRight, Trash2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function General({ rahtal, closePopup }) {
	const [data, setData] = useState(rahtal);
	const [errors, setErrors] = useState({});
	const [hasChanges, setHasChanges] = useState(false);
	useEffect(() => {
		console.log("data", JSON.stringify(data));
		console.log("initial data", JSON.stringify(rahtal));

		const hasChanges = JSON.stringify(data) === JSON.stringify(rahtal);
		setHasChanges(!hasChanges);
	}, [data, rahtal]);

	function handleInputChange(event) {
		const { name, value } = event?.target;
		setData((prevData) => ({ ...prevData, [name]: value }));
	}
	function primaryAction() {}
	function secondaryAction() {
		if (!hasChanges) {
			closePopup();
		} else {
			setData(rahtal);
			setHasChanges(false);
		}
	}
	// Rahtal image actions
	function handleAdd(event) {
		const file = event.target.files[0];
		console.log("file", file);

		if (file) {
			const imageUrl = URL.createObjectURL(file);
			console.log("imageUrl", imageUrl);

			setData((prevData) => ({ ...prevData, image_url: imageUrl }));
		}
	}

	function handleDelete() {
		setData((prevData) => ({ ...prevData, image_url: "" }));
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
						src={
							data?.image_url ||
							"/assets/images/settings_rahtal-placeholder.png"
						}
						className="w-[338px] h-[374px] !shrink-0 pointer-events-none"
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
						className="gap-2 bg-[#FFF0F0] disabled:bg-red disabled:text-white disabled:transition-none text-red text-base font-medium hover:bg-red hover:text-white transition-colors duration-500 ease "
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
