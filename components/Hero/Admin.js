import React, { useState, useEffect } from "react";
import AdminButtons from "./AdminButtons";
import Settings from "@components/Settings/Settings";
import { DEFAULT_ERROR_MESSAGE } from "@utils/data";
import { toast } from "react-toastify";
import axios from "@app/lib/axios";

export default function Admin({
	user,
	header,
	general,
	rahtal,
	websites,
	updateHeader,
	updateGeneral,
	updateRahtal,
	updateWebsites,
	setLoading,
}) {
	const [admins, setAdmins] = useState([]);
	const [adminMenu, setAdminMenu] = useState(false);
	const [pageElement, setPageElement] = useState(null);
	async function getAdmins() {
		try {
			const response = await axios.get("/users/admins");
			setAdmins(response?.data?.data ?? []);
		} catch (error) {
			toast.error(error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
		}
	}

	async function updateAdmins(deletedAdmins, addedAdmins) {
		setLoading(true);
		try {
			if (deletedAdmins?.length) {
				const deleteRes = await axios.delete("/users/admins", {
					data: deletedAdmins,
				});
				toast.success(deleteRes?.data?.message || DEFAULT_ERROR_MESSAGE, {
					toastId: "UpdatedAdmins",
				});
			}

			if (addedAdmins?.length) {
				const addRes = await axios.post("/users/admins", addedAdmins);
				toast.success(addRes?.data?.message || DEFAULT_ERROR_MESSAGE, {
					toastId: "UpdatedAdmins",
				});
			}

			await getAdmins();
		} catch (error) {
			toast.error(error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
		} finally {
			setLoading(false);
		}
	}
	useEffect(() => {
		setPageElement(document.getElementById("page"));
	}, []);

	const closePopup = () => {
		pageElement?.classList?.remove("!overflow-hidden");
		setAdminMenu(false);
	};

	const openPopup = () => {
		pageElement?.classList?.add("!overflow-hidden");
		getAdmins();
		setAdminMenu(true);
	};

	const isAdmin = user;

	return (
		<>
			<div className="w-full min-h-[54px]  pl-6">
				{isAdmin && (
					<AdminButtons adminMenu={adminMenu} openPopup={openPopup} />
				)}
			</div>
			{adminMenu && (
				<Settings
					user={user}
					header={header}
					general={general}
					rahtal={rahtal}
					admins={admins}
					websites={websites}
					updateHeader={updateHeader}
					updateGeneral={updateGeneral}
					updateRahtal={updateRahtal}
					updateAdmins={updateAdmins}
					updateWebsites={updateWebsites}
					adminMenu={adminMenu}
					closePopup={closePopup}
				/>
			)}
		</>
	);
}
