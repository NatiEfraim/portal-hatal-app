"use client";
import React, { useEffect, useRef, useState } from "react";
import AdminButtons from "./AdminButtons";
import Settings from "@components/Settings/Settings";
import { admins as adminsData, websites as websiteData } from "@utils/data";

export default function Admin() {
	const isAdmin = true;
	const [editMode, setEditMode] = useState(false);
	const settingsRef = useRef(null);
	useEffect(() => {
		if (editMode && settingsRef.current) {
			const handleFocusOut = (ev) => {
				// Check if settingsRef.current exists before accessing it
				if (
					settingsRef.current &&
					!settingsRef.current.contains(ev.relatedTarget)
				) {
					settingsRef.current.focus();
				}
			};

			const container = settingsRef.current;
			container.setAttribute("tabindex", "-1");
			container.addEventListener("focusout", handleFocusOut);

			// Cleanup the event listener when component unmounts or editMode changes
			return () => {
				if (settingsRef.current) {
					container.removeEventListener("focusout", handleFocusOut);
				}
			};
		}
	}, [editMode]);
	function closePopup() {
		setEditMode(false);
	}
	function openPopup() {
		setEditMode(true);
	}
	const admins = adminsData;
	const websites = websiteData;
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
				<div ref={settingsRef}>
					<Settings
						closePopup={closePopup}
						admins={admins}
						websites={websites}
					/>
				</div>
			)}
		</>
	);
}
