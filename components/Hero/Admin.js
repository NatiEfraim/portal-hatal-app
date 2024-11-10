"use client";
import React, { useEffect, useRef, useState } from "react";
import AdminButtons from "./AdminButtons";
import Settings from "@components/Settings/Settings";

export default function Admin({
	user,
	websites,
	admins,
	rahtal,
	getRahtal,
	getAdmins,
	getWebsites,
}) {
	const [editMode, setEditMode] = useState(false);

	const settingsRef = useRef(null);
	useEffect(() => {
		if (editMode && settingsRef.current) {
			const container = settingsRef.current;
			const handleFocusOut = (ev) => {
				if (container && !container.contains(ev.relatedTarget)) {
					container.focus();
				}
			};

			container.setAttribute("tabindex", "-1");
			container.addEventListener("focusout", handleFocusOut);

			return () => {
				container.removeEventListener("focusout", handleFocusOut);
			};
		}
	}, [editMode]);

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
				<div
					className="absolute inset-0 flex justify-center items-center backdrop-blur-sm   z-40 "
					ref={settingsRef}
				>
					<Settings
						closePopup={closePopup}
						user={user}
						admins={admins}
						websites={websites}
						rahtal={rahtal}
						getRahtal={getRahtal}
						getAdmins={getAdmins}
						getWebsites={getWebsites}
					/>
				</div>
			)}
		</>
	);
}
