import Button from "@components/ui/Button";
import Input from "@components/ui/Input";
import SettingsActions from "@components/ui/SettingsActions";
import { ArrowLeftRight, Trash2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function General({ rahtal, closePopup }) {
	const [data, setData] = useState(rahtal);
	const [hasChanges, setHasChanges] = useState(false);
	useEffect(() => {
		const hasChanges = JSON.stringify(data) === JSON.stringify(rahtal);
		setHasChanges(!hasChanges);
	}, [data, rahtal]);
	console.log("data", data);
	console.log("hasChanges", JSON.stringify(data), JSON.stringify(rahtal));
	function handleInputChange(event) {
		const { name, value } = event?.target;
		setData((prevData) => ({ ...prevData, [name]: value }));
	}
	function primaryAction() {
		console.log("primary");
	}
	function secondaryAction() {
		if (!hasChanges) {
			closePopup();
		} else {
			setData(rahtal);
			setHasChanges(false);
		}
	}
	return (
		<div className="flex flex-col gap-12">
			<div className="w-3/4 flex flex-col gap-2">
				<div className="flex flex-col leading-tight">
					<label
						htmlFor="full_name"
						className="text-lightGray text-base"
					>
						שם ראש החט״ל
					</label>
					<span className="text-lightBlue">יש לציין את הדרגה בתחילת השם</span>
				</div>
				<Input
					type="text"
					id="full_name"
					name="full_name"
					handleChange={handleInputChange}
					value={data?.full_name}
					placeholder='דרגה ושם הרחט"ל'
					required={true}
					disabled={false}
					className="text-m"
				/>
			</div>
			<div className="flex flex-col gap-4 ">
				<div className="flex flex-col gap-4 shrink-0">
					<p className="text-lightGray text-base">תמונת הרחט״ל</p>
					<Image
						alt="rahtal image"
						width={338}
						height={374}
						src={data?.image_url}
						className="w-[338px] h-[374px] !shrink-0"
					/>
				</div>
				<div className="flex gap-2">
					<Button className="gap-2 text-white bg-blue text-base font-medium hover:brightness-90 transition-brightness duration-500 ease ">
						<ArrowLeftRight className="w-6 h-6" /> החלפת תמונה
					</Button>
					<Button className="gap-2 bg-[#FFF0F0] text-red text-base font-medium hover:bg-red hover:text-white transition-colors duration-500 ease ">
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
