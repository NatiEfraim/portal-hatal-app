import Button from "@components/ui/Button";
import Search from "@components/ui/Search";
import { CirclePlus } from "lucide-react";
import { useState } from "react";
import SettingsActions from "@components/ui/SettingsActions";
import Delete from "@components/ui/Delete";
import Card from "@components/Settings/sections/Websites/Card";
import Popup from "@components/ui/Popup";
import PopupConent from "./PopupConent";

export default function Websites({ websites, closePopup }) {
	const [data, setData] = useState(websites);
	const [query, setQuery] = useState("");
	const [websiteData, setWebsiteData] = useState({
		websiteName: "",
		websiteDescription: "",
		websiteLink: "",
		websiteImage: "",
	});
	const [popup, setPopup] = useState(false);
	const hasChanges = JSON.stringify(data) !== JSON.stringify(websites);

	// TODO: check if this is wanted behaivor
	const normalizedQuery = query.replace(/\s+/g, " ").trim().toLowerCase();
	const filteredData = normalizedQuery.trim()
		? data.filter(
				(website) =>
					website.name?.toLowerCase().includes(normalizedQuery.toLowerCase()) ||
					website.description
						?.toLowerCase()
						.includes(normalizedQuery.toLowerCase())
		  )
		: data;

	function handleWebsiteDelete(uuid) {
		setData(data.filter((website) => website?.uuid !== uuid));
	}
	return (
		<>
			{popup && (
				<Popup
					className="!w-2/3"
					initialData={{
						websiteName: "",
						websiteDescription: "",
						websiteLink: "",
						imageSrc: "",
					}}
					data={websiteData}
					setData={setWebsiteData}
					content={(props) => <PopupConent {...props} />}
					closePopup={() => setPopup(false)}
					title="הוספת קישור"
				/>
			)}
			<div className=" flex-1 flex flex-col gap-5 justify-between last:pb-3">
				<div className=" flex flex-col gap-10 ">
					<div className="flex gap-2 ">
						<Search
							id={"websites-search"}
							query={query}
							setQuery={setQuery}
						/>
						<Button
							className="text-white bg-blue gap-2 text-base font-medium"
							onClick={() => setPopup(true)}
						>
							<CirclePlus className="w-6 h-6" />{" "}
							<span className="hidden settingsMenuNormal:block">קישור חדש</span>
						</Button>
					</div>
					<div className="relative ">
						<div
							className="relative flex flex-col gap-2  overflow-y-auto h-[56vh]  screen24:h-[60vh] screen27:h-[56vh]  scrollbar pr-2 "
							dir="ltr"
							tabIndex={-1}
						>
							{filteredData?.map((website) => (
								<div
									key={website?.uuid}
									dir="rtl"
									className="flex items-center gap-6 last:z-10 pl-2 "
								>
									<Card data={website} />
									<Delete
										uuid={website?.uuid}
										tabIndex={-1}
										handleDelete={handleWebsiteDelete}
										// isDisabled,
										buttonClassName="!p-3 !rounded-full w-fit bg-lightRed "
										iconClassName="w-6 h-6 text-red settingsMenuNormal:w-8 settingsMenuNormal:h-8"
									/>
								</div>
							))}
						</div>
						<div className="absolute   h-10 bottom-0  w-full pointer-events-none bg-gradient-to-t from-white to-transparent" />
					</div>
				</div>

				<SettingsActions
					primaryText="שמור שינויים"
					secondaryText={hasChanges ? "ביטול" : "סגור"}
					isDisabled={!hasChanges}
					// primaryAction={primaryAction}
					// secondaryAction={secondaryAction}
				/>
			</div>
		</>
	);
}
