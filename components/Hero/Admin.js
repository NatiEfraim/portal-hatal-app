"use client";
import React, { useEffect, useRef, useState } from "react";
import AdminButtons from "./AdminButtons";
import Settings from "@components/Settings/Settings";

export default function Admin({ isAdmin, websites, admins, rahtal }) {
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
						rahtal={rahtal}
					/>
				</div>
			)}
		</>
	);
}
