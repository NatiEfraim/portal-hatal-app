import React, { useState, useEffect } from "react";
import AdminButtons from "./AdminButtons";
import Settings from "@components/Settings/Settings";

export default function Admin({
	user,
	rahtal,
	admins,
	websites,
	updateRahtal,
	updateAdmins,
	updateWebsites,
}) {
	const [adminMenu, setAdminMenu] = useState(false);
	const [pageElement, setPageElement] = useState(null);

	useEffect(() => {
		setPageElement(document.getElementById("page"));
	}, []);

	const closePopup = () => {
		pageElement?.classList?.remove("!overflow-hidden");
		setAdminMenu(false);
	};

	const openPopup = () => {
		pageElement?.classList?.add("!overflow-hidden");
		setAdminMenu(true);
	};

	const isAdmin = user?.role?.name === "admin";

	return (
		<>
			<div className="w-full min-h-[50px]  pl-6">
				{isAdmin && (
					<AdminButtons
						adminMenu={adminMenu}
						openPopup={openPopup}
					/>
				)}
			</div>
			{adminMenu && (
				<Settings
					user={user}
					rahtal={rahtal}
					admins={admins}
					websites={websites}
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
