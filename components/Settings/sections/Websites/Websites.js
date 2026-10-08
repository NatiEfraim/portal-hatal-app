import Button from "@components/ui/Button";
import Search from "@components/ui/Search";
import { AlertCircle, CirclePlus } from "lucide-react";
import { useEffect, useState } from "react";
import SettingsActions from "@components/ui/SettingsActions";
import { v4 as uuidv4 } from "uuid";
import Popup from "@components/ui/Popup";
import PopupConent from "./PopupConent";
import SortableWebsites from "./SortableWebsites";
import { initialWebsiteData } from "@utils/data";
import { toast } from "react-toastify";

export default function Websites({
	websites,
	closePopup,
	updateData,
	setSectionHasChanges,
}) {
	const [data, setData] = useState(websites);
	const [query, setQuery] = useState("");
	const [websiteData, setWebsiteData] = useState(initialWebsiteData);
	const [popup, setPopup] = useState(false);
	const [edit, setEdit] = useState([]);
	const hasChanges = JSON.stringify(data) !== JSON.stringify(websites);
	useEffect(() => {
		setSectionHasChanges(hasChanges);
	}, [hasChanges, setSectionHasChanges]);
	useEffect(() => {
		const section = document.getElementById("settings-section");

		section.classList.toggle("overflow-y-auto", !popup);
	}, [popup]);
	const normalizedQuery = query.trim().toLowerCase();
	const preprocessedData = data.map((website) => ({
		...website,
		normalizedName: website.name.trim().toLowerCase(),
		normalizedDescription: website.description.trim()?.toLowerCase(),
	}));

	const filteredData = normalizedQuery
		? preprocessedData.filter(
				(website) =>
					website.normalizedName.startsWith(normalizedQuery) ||
					website.normalizedDescription.startsWith(normalizedQuery)
		  )
		: data;
	function secondaryAction() {
		if (!hasChanges) {
			closePopup();
		} else {
			setData(websites);
			setEdit([]);
		}
	}

	function handleImageAdd(event, uuid) {
		const file = event.target.files[0];
		const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
		if (file) {
			if (!allowedTypes.includes(file.type)) {
				toast.error("התמונה חייבת להיות מסוג: jpeg, png, jpg.");
				return;
			}

			setData((prevData) =>
				prevData.map((website) =>
					website?.uuid === uuid ? { ...website, image: file } : website
				)
			);
		}
	}
	function handleImageDelete(uuid) {
		setData((prevData) =>
			prevData.map((website) =>
				website.uuid === uuid ? { ...website, image: "" } : website
			)
		);
	}
	function handleWebsiteDelete(uuid) {
		const updatedData = data.filter((website) => website?.uuid !== uuid);

		const updatedEdit = edit.filter((editedUuid) => editedUuid !== uuid);

		setData(updatedData);
		setEdit(updatedEdit);
	}
	function checkWebsiteUnique(uuid) {
		const errors = [];

		const isDuplicate = (field, value, excludedUuid) => {
			return data.some(
				(website) =>
					website?.uuid !== excludedUuid &&
					website?.[field]?.toLowerCase().trim() === value?.toLowerCase().trim()
			);
		};

		const websiteToValidate = uuid
			? data?.find((website) => website.uuid === uuid)
			: websiteData;

		if (!websiteToValidate) {
			return { isValid: false, error: ["לא נמצא אתר לעריכה"] };
		}

		if (isDuplicate("name", websiteToValidate.name, uuid)) {
			errors.push("אתר עם השם הזה כבר קיים");
		}

		if (isDuplicate("link", websiteToValidate.link, uuid)) {
			errors.push("אתר עם הקישור הזה כבר קיים");
		}

		if (errors.length > 0) {
			return { isValid: false, error: errors };
		}
		return { isValid: true, error: null };
	}

	async function handleWebsiteCreation() {
		const { uuid, position, ...rest } = websiteData;
		const emptyFields = Object.values(rest).some((value) => {
			if (value instanceof File) {
				return false;
			}
			return value.trim() === "";
		});

		const allFields = document.querySelectorAll(".validate");
		allFields.forEach((field) => {
			const fieldValue =
				field.name === "image"
					? !websiteData[field.id]?.name
					: websiteData[field.id];

			field.classList.toggle("invalid", fieldValue === "" || !fieldValue);
		});

		if (emptyFields) {
			return;
		}

		const isUnique = checkWebsiteUnique();
		if (!isUnique?.isValid) {
			isUnique?.error.forEach((error, index) =>
				toast.error(error, { toastId: `error-${index}` })
			);
			return;
		}
		const newWebsite = {
			...websiteData,
			name: websiteData.name.trim(),
			description: websiteData.description.trim(),
			link: websiteData.link.trim(),
			uuid: uuidv4(),
			position: data.length,
		};
		setData((prevData) => [...prevData, newWebsite]);
		setWebsiteData(initialWebsiteData);
		closeAddPopup();
	}

	async function primaryAction() {
		if (edit.length > 0) {
			toast.error("לא ניתן לשמור בזמן עריכה", {
				toastId: "editingNotification",
			});
			return;
		}
		const deletedWebsites = websites
			.filter((website) => !data.some((item) => item.uuid === website.uuid))
			.map((website) => website.uuid);
		const addedWebsites = data.filter(
			(item) => !websites.some((website) => item?.uuid === website?.uuid)
		);

		const editedWebsites = data
			.filter((item) => {
				const initial = websites.find((website) => website.uuid === item.uuid);
				if (!initial) return false;
				return Object.keys(item).some(
					(key) => JSON.stringify(initial[key]) !== JSON.stringify(item[key])
				);
			})
			.map((item) => {
				const initial = websites.find((website) => website.uuid === item.uuid);
				const changes = Object.keys(item).reduce((acc, key) => {
					if (JSON.stringify(initial[key]) !== JSON.stringify(item[key])) {
						acc[key] = item[key];
					}
					return acc;
				}, {});
				return { uuid: item?.uuid, ...changes };
			});

		await updateData(deletedWebsites, addedWebsites, editedWebsites);
	}
	const closeAddPopup = () => {
		setWebsiteData(initialWebsiteData);
		setPopup(false);
	};
	const openAddPopup = () => setPopup(true);
	return (
		<>
			{popup && (
				<Popup
					className="!w-4/5"
					popup={popup}
					data={websiteData}
					setData={setWebsiteData}
					isDisabled={false}
					primaryAction={handleWebsiteCreation}
					content={(props) => <PopupConent {...props} />}
					closePopup={closeAddPopup}
					title="הוספת קישור"
				/>
			)}
			<div className=" flex-1 flex flex-col gap-5 justify-between last:pb-3">
				<div className=" flex flex-col gap-10 ">
					<div className="flex gap-2 ">
						<Search id={"websites-search"} query={query} setQuery={setQuery} />
						<Button
							className="text-white bg-blue gap-2 text-base font-medium"
							onClick={openAddPopup}
						>
							<CirclePlus className="w-6 h-6" />{" "}
							<span className="hidden settingsMenuNormal:block">קישור חדש</span>
						</Button>
					</div>
					<div className="relative ">
						<SortableWebsites
							isDisabled={query.trim()}
							checkWebsiteUnique={checkWebsiteUnique}
							edit={edit}
							setEdit={setEdit}
							data={filteredData}
							setData={setData}
							handleImageAdd={handleImageAdd}
							handleImageDelete={handleImageDelete}
							handleDelete={handleWebsiteDelete}
						/>

						<div className="absolute   h-10 bottom-0  w-full pointer-events-none bg-gradient-to-t from-white to-transparent" />
					</div>
				</div>
				<div
					className={`flex w-full gap-2 items-center ${
						edit.length ? "justify-between" : "justify-end"
					} `}
				>
					{edit.length !== 0 && (
						<div className="text-red text-base w-fit text-center flex items-center font-semibold gap-1">
							<AlertCircle className="screenS:block hidden w-7 h-7" />
							<span>
								{edit.length === 1
									? "שדה בעריכה"
									: `${edit.length} שדות בעריכה`}
							</span>
						</div>
					)}
					<SettingsActions
						primaryText="שמור שינויים"
						secondaryText={hasChanges ? "ביטול" : undefined}
						isDisabled={!hasChanges || edit.length}
						primaryAction={primaryAction}
						secondaryAction={secondaryAction}
					/>
				</div>
			</div>
		</>
	);
}
