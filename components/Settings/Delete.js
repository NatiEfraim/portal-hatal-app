import Button from "@components/ui/Button";
import { Trash2 } from "lucide-react";
import React from "react";

export default function Delete() {
	return (
		<div className="w-fit bg-lightRed rounded-full">
			<Button className="!p-3 !rounded-full">
				<Trash2 className="w-6 h-6 text-red settingsMenuNormal:w-8 settingsMenuNormal:h-8" />
			</Button>
		</div>
	);
}
