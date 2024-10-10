import Button from "@components/ui/Button";
import Image from "next/image";

import React from "react";

export default function AdminButtons({ editMode, setEditMode }) {
	return (
		<div className="w-full  flex justify-end font-main">
			<Button
				className="border border-white py-1  px-4 text-m gap-2 "
				disabled={editMode}
				onClick={() => setEditMode((prevMode) => !prevMode)}
			>
				<Image
					alt="edit icon"
					width={24}
					height={24}
					src="/assets/icons/buttons/settings.svg"
					className="h-6 w-6"
				/>
				הגדרות
			</Button>
		</div>
	);
}
