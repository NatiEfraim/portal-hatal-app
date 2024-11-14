import Button from "@components/ui/Button";
import { SettingsIcon } from "lucide-react";
import React from "react";

export default function AdminButtons({ adminMenu, openPopup }) {
	return (
		<div className="w-full  flex justify-end font-main">
			<Button
				className="border border-white py-1  px-4 text-m gap-2 hover:bg-white hover:text-black transition-colors duration-500 ease"
				disabled={adminMenu}
				onClick={openPopup}
			>
				<SettingsIcon className="w-6 h-6" />
				הגדרות
			</Button>
		</div>
	);
}
