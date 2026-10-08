import ImageButtons from "@components/Settings/ImageButtons";
import ImageWithFallback from "@components/ui/ImageWithFallback";
import Input from "@components/ui/Input";
import SettingsActions from "@components/ui/SettingsActions";

import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";

export default function Hero({
	hero,
	updateData,
	closePopup,
	setSectionHasChanges,
}) {
	const [data, setData] = useState(hero);

	const fileInputRef = useRef(null);
	const hasChanges = (() => {
		const normalizedData = {
			...data,
			full_name: data.full_name?.trim(),
		};
		const normalizedHero = {
			...hero,
			full_name: hero.full_name?.trim(),
		};
		return JSON.stringify(normalizedData) !== JSON.stringify(normalizedHero);
	})();
	useEffect(() => {
		setSectionHasChanges(hasChanges);
	}, [hasChanges, setSectionHasChanges]);

	function handleInputChange(event) {
		const { name, value } = event?.target;
		const normalizedValue = value.replace(/\s+/g, " ");
		setData((prevData) => ({ ...prevData, [name]: normalizedValue }));
	}

	function getChangedData() {
		const changedData = {};
		["image", "full_name"]?.forEach((key) => {
			if (data[key] !== hero[key]) {
				changedData[key] = data[key];
			}
		});
		return changedData;
	}
	async function primaryAction() {
		const changedData = getChangedData();

		if (Object.keys(changedData).length > 0) {
			await updateData(changedData, data?.uuid);
		}
	}

	function secondaryAction() {
		if (!hasChanges) {
			closePopup();
		} else {
			setData(hero);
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
			<div className="flex flex-col gap-8">
				<div className="w-full settingsMenuNormal:w-4/5  flex flex-col gap-2">
					<div className="flex flex-col leading-tight">
						<label
							htmlFor="full_name"
							className="text-lightGray w-fit text-base"
						>
							שם ראש החט״ל
						</label>

						<span className="text-blue w-fit">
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
							max={30}
							placeholder='דרגה ושם הרחט"ל'
							className="!border-blue w-full leading-none text-m"
						/>
					</div>
				</div>
				<div className="flex flex-col gap-4 ">
					<div className="flex flex-col gap-4 shrink-0">
						<div>
							<p className="text-lightGray text-base w-fit">תמונת הרחט"ל</p>
							<span className="text-blue text-right">
								מידות המסגרת הן 400x477
							</span>
						</div>
						<div className="w-[350px] h-[350px] flex items-center justify-center rounded-lg">
							<ImageWithFallback
								alt="hero settings image"
								width={350}
								height={350}
								draggable={false}
								src={data?.image}
								fallBack={"/assets/images/placeholders/general-placeholder.svg"}
								className="w-auto h-auto max-h-[350px] !shrink-0 rounded-lg   "
							/>
						</div>
					</div>
					<ImageButtons
						fileInputRef={fileInputRef}
						textMode="full"
						fileId="image"
						handleAdd={handleAdd}
						handleDelete={handleDelete}
						isDisabled={!data?.image}
						tabIndex={0}
					/>
				</div>
			</div>
			<SettingsActions
				isDisabled={!hasChanges}
				primaryText="שמור שינויים"
				secondaryText={hasChanges ? "ביטול" : undefined}
				primaryAction={primaryAction}
				secondaryAction={secondaryAction}
			/>
		</div>
	);
}
