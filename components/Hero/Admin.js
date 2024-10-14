"use client";
import React, { useState } from "react";
import AdminButtons from "./AdminButtons";
import Settings from "@components/Settings/Settings";
import { admins as adminsData } from "@utils/data";

export default function Admin() {
	const isAdmin = true;
	const [editMode, setEditMode] = useState(false);
	function closePopup() {
		setEditMode(false);
	}
	function openPopup() {
		setEditMode(true);
	}
	const admins = adminsData;
	return (
		<>
			<div className="w-full h-[47px] max-h-[47px]  pl-6">
				{isAdmin && (
					<AdminButtons
						editMode={editMode}
						openPopup={openPopup}
					/>
				)}
			</div>
			{editMode && (
				<Settings
					closePopup={closePopup}
					admins={admins}
					websites={websites}
				/>
			)}
		</>
	);
}
