import Button from "@components/ui/Button";
import Item from "@components/Settings/sections/Admins/Item";
import Search from "@components/ui/Search";
import { UserPlus } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import SettingsActions from "@components/ui/SettingsActions";
import Popup from "@components/ui/Popup";
import PopupConent from "./PopupConent";
import { initialADFSUserData } from "@utils/data";
import "@styles/loader.css";
import SectionNotFound from "@components/ui/SectionNotFound";
export default function Admins({
	admins,
	closePopup,
	user,
	updateData,
	setSectionHasChanges,
}) {
	const [data, setData] = useState(admins);

	const [query, setQuery] = useState("");
	const [userData, setUserData] = useState(initialADFSUserData);
	const [popup, setPopup] = useState(false);
	const hasChanges = JSON.stringify(data) !== JSON.stringify(admins);
	useEffect(() => {
		setSectionHasChanges(hasChanges);
	}, [hasChanges, setSectionHasChanges]);
	useEffect(() => {
		const section = document.getElementById("settings-section");

		section.classList.toggle("overflow-y-auto", !popup);
	}, [popup]);
	const normalizedQuery = query.trim().toLowerCase();
	const filteredData = normalizedQuery
		? data.filter(
				(admin) =>
					admin.full_name?.trim()?.toLowerCase().startsWith(normalizedQuery) ||
					admin.personal_number
						?.trim()
						?.toLowerCase()
						.startsWith(normalizedQuery)
		  )
		: data;
	function handleAdminDelete(uuid) {
		setData(data.filter((admin) => admin.uuid !== uuid));
	}
	function handleAdminAdd() {
		setData((prevData) => [...prevData, userData]);
	}

	async function primaryAction() {
		const deletedAdmins = admins
			.filter((admin) => !data.some((item) => item.uuid === admin.uuid))
			.map((admin) => admin.uuid);

		const addedAdmins = data.filter(
			(item) => !admins.some((admin) => item?.uuid === admin?.uuid)
		);

		await updateData(deletedAdmins, addedAdmins);
	}
	function secondaryAction() {
		if (!hasChanges) {
			closePopup();
		} else {
			setData(admins);
		}
	}
	// memozied this function since its passed as a prop to the popup which caused infinite rerenders
	const checkPersonalNumberExists = useCallback(
		(personalNumber) => {
			const existsInData = data.some(
				(admin) => admin?.personal_number === personalNumber
			);
			const existsInInitial = admins.some(
				(admin) =>
					admin?.personal_number === personalNumber &&
					!data.some((item) => item.uuid === admin.uuid)
			);
			return existsInData || existsInInitial;
		},
		[data, admins]
	);
	const closeAddPopup = () => {
		setUserData(initialADFSUserData);
		setPopup(false);
	};
	const openAddPopup = () => setPopup(true);

	function addPopupPrimaryAction() {
		const someEmpty = Object.values(userData).some((value) => value === "");
		const personalNumberInput = document.getElementById("personal_number");
		personalNumberInput.classList.toggle("invalid", someEmpty);
		if (someEmpty) {
			return;
		}

		handleAdminAdd();
		setUserData(initialADFSUserData);
		closeAddPopup();
	}

	return (
		<>
			{popup && (
				<Popup
					popup={popup}
					data={userData}
					setData={setUserData}
					checkAlreadyExists={checkPersonalNumberExists}
					primaryAction={addPopupPrimaryAction}
					className="!w-3/4"
					isDisabled={false}
					content={(props) => <PopupConent {...props} />}
					closePopup={closeAddPopup}
					title="הוספת מנהל מערכת"
				/>
			)}
			<div className="flex-1 flex flex-col justify-between gap-5  last:pb-3">
				<div className="h-full flex flex-col gap-10">
					<div className="flex gap-2">
						<Search id={"admins-search"} query={query} setQuery={setQuery} />
						<Button
							onClick={openAddPopup}
							className="text-white bg-blue gap-2 text-base font-medium"
						>
							<UserPlus className="w-6 h-6 " />{" "}
							<span className="hidden settingsMenuNormal:block">
								הוספת מנהל מערכת
							</span>
						</Button>
					</div>

					{filteredData.length ? (
						<div
							className="flex flex-col gap-2 outline-none overflow-y-auto overscroll-contain h-[56vh] screen24:gap-3 screen24:h-[59vh] screen27:h-[54vh] scrollbar pr-2 scroll-smooth"
							dir="ltr"
						>
							{filteredData?.map((admin) => (
								<div
									key={admin?.uuid}
									dir="rtl"
									className="bg-settingsBg bg-opacity-45 rounded-lg last:z-10"
								>
									<Item
										data={admin}
										isDisabled={admin?.uuid === user?.uuid}
										handleDelete={handleAdminDelete}
									/>
								</div>
							))}
						</div>
					) : (
						<div className="h-full flex items-center justify-center">
							{query ? (
								<SectionNotFound
									text={"לא נמצאו מנהלי מערכת"}
									image={"/assets/images/adminsNotFound.svg"}
								/>
							) : (
								<div className="loader" />
							)}
						</div>
					)}
				</div>
				<SettingsActions
					isDisabled={!hasChanges}
					primaryText="שמור שינויים"
					secondaryText={hasChanges ? "ביטול" : "סגור"}
					primaryAction={primaryAction}
					secondaryAction={secondaryAction}
				/>
			</div>
		</>
	);
}
