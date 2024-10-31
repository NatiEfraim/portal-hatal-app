import Button from "@components/ui/Button";
import Search from "@components/ui/Search";
import { CirclePlus } from "lucide-react";
import Card from "../Card";
import { useState } from "react";
import SettingsActions from "@components/ui/SettingsActions";

export default function Websites({ websites, closePopup }) {
	const [data, setData] = useState(websites);
	console.log("data", data);

	return (
		<div className="h-full flex flex-col gap-11 last:pb-3">
			<div className="flex gap-2">
				<Search />
				<Button className="text-white bg-blue gap-2 text-base font-medium">
					<CirclePlus className="w-6 h-6" /> קישור חדש
				</Button>
			</div>
			<div
				className="flex flex-col gap-2 h-full overflow-y-auto max-h-[570px] scrollbar pr-2"
				dir="ltr"
			>
				{data?.map((website) => (
					<div
						key={website?.uuid}
						dir="rtl"
						className=""
					>
						<Card data={data} />
					</div>
				))}
			</div>
			<SettingsActions
			// hasChanges={hasChanges}
			// primaryAction={primaryAction}
			// secondaryAction={secondaryAction}
			/>
		</div>
	);
}
