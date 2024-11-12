import Button from "@components/ui/Button";
import Item from "@components/Settings/sections/Admins/Item";
import Search from "@components/ui/Search";
import { UserPlus } from "lucide-react";
import { useEffect, useState } from "react";
import SettingsActions from "@components/ui/SettingsActions";
import Popup from "@components/ui/Popup";
import PopupConent from "./PopupConent";

export default function Admins({ admins, closePopup, user, updateData }) {
	const [data, setData] = useState(admins);
	const [userData, setUserData] = useState({
		uuid: "",
		full_name: "",
		personal_number: "",
	});
	const [hasChanges, setHasChanges] = useState(false);
	const [popup, setPopup] = useState(false);
	// console.log("data", data);
	// console.log("admins", admins);

	useEffect(() => {
		console.log("check for changes");
		const hasChanges = JSON.stringify(data) === JSON.stringify(admins);
		setHasChanges(!hasChanges);
		// purposly ommiting admins to prevent unnecessary re-renders and checking for changes before data is updated.
	}, [data]);

	useEffect(() => {
		console.log("updateData");
		setData(admins);
	}, [admins]);

	function handleAdminDelete(uuid) {
		// TODO: delete admin from the API and update the state accordingly.
		setData(data.filter((admin) => admin.uuid !== uuid));
	}
	function handleAdminAdd() {
		setData((prevData) => [...prevData, userData]);
	}
	// TODO: refactor this to try and remove the delay and not have to use hasChanges
	async function primaryAction() {
		const deletedAdmins = admins
			.filter((admin) => !data.some((item) => item.uuid === admin.uuid))
			.map((admin) => admin.uuid);

		const addedAdmins = data
			.filter((item) => !admins.some((admin) => item?.uuid === admin?.uuid))
			.map((item) => item?.uuid);
		try {
			setHasChanges(false);
			console.log("save");
			await updateData(deletedAdmins, addedAdmins);
		} catch (error) {
			console.error("Update failed:", error);
			setHasChanges(true);
		}
	}
	function secondaryAction() {
		if (!hasChanges) {
			closePopup();
		} else {
			setData(admins);
			setHasChanges(false);
		}
	}
	function checkPersonalNumberExists(personalNumber) {
		return data.some((admin) => admin?.personal_number === personalNumber);
	}

	return (
		<>
			{popup && (
				<Popup
					initialData={{ uuid: "", full_name: "", personal_number: "" }}
					data={userData}
					setData={setUserData}
					checkAlreadyExists={checkPersonalNumberExists}
					handleAdd={handleAdminAdd}
					className="!w-2/3"
					content={(props) => <PopupConent {...props} />}
					closePopup={() => setPopup(false)}
					// primaryAction={}
					// secondaryAction={}
					title="הוספת מנהל מערכת"
				/>
			)}
			<div className="flex-1 flex flex-col justify-between gap-5  last:pb-3">
				<div className="flex flex-col gap-10">
					<div className="flex gap-2">
						<Search id={"admins-search"} />
						<Button
							onClick={() => setPopup(true)}
							className="text-white bg-blue gap-2 text-base font-medium"
						>
							<UserPlus className="w-6 h-6 " />{" "}
							<span className="hidden settingsMenuNormal:block">
								הוספת מנהל מערכת
							</span>
						</Button>
					</div>
					<div className="relative">
						<div
							className="flex flex-col gap-2  overflow-y-auto h-[56vh] screen24:gap-3  screen24:h-[59vh]  screen27:h-[54vh]   scrollbar pr-2"
							dir="ltr"
						>
							{data?.map((admin) => (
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
						<div className="absolute   h-10 bottom-0  w-full pointer-events-none bg-gradient-to-t from-white to-transparent" />
					</div>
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
