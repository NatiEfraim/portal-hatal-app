import Upload from "@components/ui/Upload";
import Delete from "@components/ui/Delete";
import ImageWithFallback from "@components/ui/ImageWithFallback";

import Input from "@components/ui/Input";
import { useRef, useState } from "react";
import { toast } from "react-toastify";

export default function PopupConent({ data, setData }) {
	const fileInputRef = useRef(null);

	function handleChange(event) {
		const { name, value } = event.target;
		const normalizedValue = value.replace(/\s+/g, " ");
		setData((prevData) => ({ ...prevData, [name]: normalizedValue }));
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
	function handleAdd(event) {
		const file = event.target.files[0];

		const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
		if (file) {
			if (!allowedTypes.includes(file.type)) {
				toast.error("התמונה חייבת להיות מסוג: jpeg, png, jpg.");
				return;
			}

			setData((prevData) => ({ ...prevData, image: file }));
		}
	}
	return (
		<div className="flex flex-col settingsMenuNormal:flex-row   ~gap-6/10 ">
			<div className=" flex flex-col justify-center items-center gap-4">
				<div
					className="w-[200px] h-[160px] flex  items-center justify-center validate rounded-[9.6px] "
					id="image"
				>
					<ImageWithFallback
						alt="websites settings image"
						width={200}
						height={160}
						draggable={false}
						src={data?.image}
						fallBack={
							"/assets/images/placeholders/websites-placeholder-settings.svg"
						}
						className="w-auto h-auto max-w-[200px] max-h-[160px] shrink-0 "
					/>
				</div>
				<span className="text-base text-blue">מידות המסגרת הן 200x160</span>
				<div className="flex gap-8">
					<Upload
						fileId="upload"
						fileInputRef={fileInputRef}
						buttonClassName="!p-3 !rounded-full w-fit bg-[#F0F6FE]  "
						iconClassName="w-8 h-8 text-blue"
						handleAdd={handleAdd}
					/>
					<Delete
						buttonClassName="!p-3 !rounded-full w-fit bg-lightRed "
						iconClassName="w-8 h-8 text-red "
						handleDelete={handleDelete}
						isDisabled={!data?.image}
					/>
				</div>
			</div>

			<div className="flex-1 flex flex-col gap-2">
				<div>
					<label htmlFor="name" className="text-blue text-m whitespace-nowrap">
						שם מערכת
					</label>
					<Input
						id="name"
						name="name"
						placeholder="---"
						required={true}
						max={30}
						className="placeholder:text-blue text-m validate"
						handleChange={handleChange}
						value={data?.name}
					/>
				</div>
				<div>
					<label
						htmlFor="description"
						className="text-blue text-m whitespace-nowrap"
					>
						הסבר קצר
					</label>
					<Input
						id="description"
						name="description"
						placeholder="---"
						max={45}
						required={true}
						className="placeholder:text-blue text-m validate"
						handleChange={handleChange}
						value={data?.description}
					/>
				</div>
				<div>
					<label htmlFor="link" className="text-blue text-m whitespace-nowrap">
						קישור למערכת
					</label>
					<Input
						id="link"
						name="link"
						required={true}
						placeholder="---"
						className="placeholder:text-blue text-m validate"
						handleChange={handleChange}
						value={data?.link}
					/>
				</div>
			</div>
		</div>
	);
}
