import Button from "@components/ui/Button";
import Image from "next/image";

import React from "react";

export default function AdminButtons({ edit = false }) {
	return (
		<div className="w-full  flex justify-end font-main">
			{!edit && (
				<Button className="border border-white py-1 px-4 text-m gap-2 ">
					<Image
						alt="edit icon"
						width={24}
						height={24}
						src="/assets/icons/buttons/edit.svg"
						className="h-6 w-6"
					/>
					עריכה
				</Button>
			)}

			{edit && (
				<div className=" flex gap-2">
					<Button className="border border-white py-1  px-4 text-m gap-2 ">
						<Image
							alt="edit icon"
							width={24}
							height={24}
							src="/assets/icons/buttons/settings.svg"
							className="h-6 w-6"
						/>
						הגדרות
					</Button>
					<Button className="bg-blue py-1  px-4 text-m gap-2 ">
						שמור שינויים
					</Button>
				</div>
			)}
		</div>
	);
}
