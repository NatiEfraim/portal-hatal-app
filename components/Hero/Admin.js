"use client";
import React, { useState } from "react";
import AdminButtons from "./AdminButtons";
import Settings from "@components/Settings/Settings";

export default function Admin({
	user,
	websites,
	admins,
	rahtal,
	getRahtal,
	updateRahtal,
	updateAdmins,
	getAdmins,
	getWebsites,
}) {
	const [editMode, setEditMode] = useState(false);

	function closePopup() {
		setEditMode(false);
	}
	function openPopup() {
		setEditMode(true);
	}
	const isAdmin = user?.role?.name === "admin";

	return (
		<>
			<div className="w-full min-h-[50px]  pl-6">
				{isAdmin && (
					<AdminButtons
						editMode={editMode}
						openPopup={openPopup}
					/>
				)}
			</div>
			{editMode && (
				<Settings
					editMode={editMode}
					closePopup={closePopup}
					user={user}
					admins={admins}
					websites={websites}
					rahtal={rahtal}
					getRahtal={getRahtal}
					updateRahtal={updateRahtal}
					updateAdmins={updateAdmins}
					getAdmins={getAdmins}
					getWebsites={getWebsites}
				/>
			)}
		</>
	);
}
