import Button from "@components/ui/Button";
import Input from "@components/ui/Input";
import { ArrowLeftRight, Trash2 } from "lucide-react";
import Image from "next/image";

export default function General({ setHasChanges }) {
	console.log(setHasChanges);

	let image = "";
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
					nameId="full_name"
					// handleChange={handleChange}
					value={""}
					placeholder='דרגה ושם הרחט"ל'
					required={true}
					disabled={false}
					className="text-m"
				/>
			</div>
			<div className="flex flex-col gap-4 ">
				<div className="flex flex-col gap-4">
					<p className="text-lightGray text-base">תמונת הרחט״ל</p>
					<Image
						alt="rahtal image"
						width={338}
						height={374}
						src={image || "/assets/images/settings-placeholder.png"}
					/>
				</div>
				<div className="flex gap-2">
					<Button className="gap-2 text-white bg-blue text-base font-medium hover:brightness-90 transition-all duration-500 ease ">
						<ArrowLeftRight className="w-6 h-6" /> החלפת תמונה
					</Button>
					<Button className="gap-2 bg-[#FFF0F0] text-red text-base font-medium hover:bg-red hover:text-white transition-colors duration-500 ease ">
						<Trash2 className="w-6 h-6" /> מחיקת תמונה
					</Button>
				</div>
			</div>
		</div>
	);
}
