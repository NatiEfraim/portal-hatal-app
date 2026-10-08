import Button from "@components/ui/Button";
import { SettingsIcon } from "lucide-react";
import React from "react";

export default function AdminButtons({ adminMenu, openPopup }) {
	return (
		<div className="w-full  flex justify-end font-main">
			<Button
				className="border border-white/20 bg-white/10 backdrop-blur-md text-white py-2 px-4 text-base font-medium gap-2 !rounded-xl hover:bg-white hover:text-dark transition-colors duration-300 ease"
				disabled={adminMenu}
				onClick={openPopup}
			>
				<SettingsIcon className="w-5 h-5" />
				הגדרות
			</Button>
		</div>
	);
}
