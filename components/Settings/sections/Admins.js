import Button from "@components/ui/Button";
import Item from "@components/Settings/Item";
import Search from "@components/ui/Search";
import { UserPlus } from "lucide-react";
import { useState } from "react";
import SettingsActions from "@components/ui/SettingsActions";

export default function Admins({ admins, closePopup }) {
	const [data, setData] = useState(admins);
	console.log("data", data);
	return (
		<div className="h-full flex flex-col justify-between gap-5   last:pb-3">
			<div className="flex flex-col gap-8">
				<div className="flex gap-2">
					<Search />
					<Button className="text-white bg-blue gap-2 text-base font-medium">
						<UserPlus className="w-6 h-6 " />{" "}
						<span className="hidden settingsMenuNormal:block">
							הוספת מנהל מערכת
						</span>
					</Button>
				</div>
				<div
					className="flex flex-col gap-2 h-full overflow-y-auto max-h-[504px] screen24:max-h-[570px] scrollbar pr-2"
					dir="ltr"
				>
					{data?.map((admin) => (
						<div
							key={admin?.uuid}
							dir="rtl"
							className="bg-settingsBg bg-opacity-45 rounded-lg"
						>
							<Item data={admin} />
						</div>
					))}
				</div>
			</div>
			<SettingsActions
			// hasChanges={hasChanges}
			// primaryAction={primaryAction}
			// secondaryAction={secondaryAction}
			/>
		</div>
	);
}
