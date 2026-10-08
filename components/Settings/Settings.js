import { Archive as ArchiveIcon, ChevronLeft, Quote, ShieldCheck, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Link, SlidersHorizontal, UsersRound } from "lucide-react";

import FocusTrap from "@components/ui/FocusTrap";

import Admins from "./sections/Admins/Admins";
import Websites from "./sections/Websites/Websites";
import Hero from "./sections/Hero/Hero";
import General from "./sections/General/General";
import Header from "./sections/Header/Header";
import Archive from "./sections/Archive/Archive";
import ArchiveViewers from "./sections/ArchiveViewers/ArchiveViewers";
import ConfirmPopup from "./ConfirmPopup";

/* Management screens, grouped as they appear in the top navigation bar */
export const SECTION_GROUPS = [
	{ id: "content", title: "ניהול תוכן", sections: [1, 2, 3, 5] },
	{ id: "users", title: "משתמשים והרשאות", sections: [4, 7] },
];

/* Management workspace under the top bar; the bar picks the screen (requested), unsaved changes still ask to confirm */
export default function Settings({
	user,
	role,
	header,
	general,
	hero,
	admins,
	archiveViewers,
	websites,
	updateHeader,
	updateGeneral,
	updateHero,
	updateAdmins,
	updateArchiveViewers,
	updateWebsites,
	adminMenu,
	requested,
	onSelectedChange,
	closePopup,
}) {
	const isAdmin = role === "admin";
	const [selected, setSelected] = useState(requested?.id ?? (isAdmin ? 1 : 6));
	const [sectionHasChanges, setSectionHasChanges] = useState(false);
	const [confirmation, setConfirmation] = useState(null);

	const allSections = [
		{
			id: 1,
			title: "כותרת ראשית",
			shortTitle: "כותרת",
			icon: <Sparkles className="w-6 h-6 " />,
			page: Header,
			nameId: "header",
			data: header,
			updateData: updateHeader,
		},
		{
			id: 2,
			title: "כללי",
			shortTitle: "כללי",
			icon: <Quote className="w-6 h-6 " />,
			page: General,
			nameId: "general",
			data: general,
			updateData: updateGeneral,
		},
		{
			id: 3,
			title: 'ראש החט"ל',
			shortTitle: 'רחט"ל',
			icon: <SlidersHorizontal className="w-6 h-6 " />,
			page: Hero,
			nameId: "hero",
			data: hero,
			updateData: updateHero,
		},
		{
			id: 4,
			title: "מנהלי מערכת",
			shortTitle: "מנהלים",
			icon: <UsersRound className="w-6 h-6 " />,
			page: Admins,
			nameId: "admins",
			data: admins,
			updateData: updateAdmins,
		},
		{
			id: 5,
			title: "ניהול קישורים",
			shortTitle: "קישורים",
			icon: <Link className="w-6 h-6 " />,
			page: Websites,
			nameId: "websites",
			data: websites,
			updateData: updateWebsites,
		},
		{
			id: 6,
			title: isAdmin ? "ארכיון" : "ארכיון משימות",
			shortTitle: "ארכיון",
			icon: <ArchiveIcon className="w-6 h-6 " />,
			page: Archive,
			nameId: "archive",
			data: null,
			updateData: null,
			extraProps: { tasksOnly: !isAdmin },
		},
		{
			id: 7,
			title: "הרשאות ארכיון משימות",
			shortTitle: "הרשאות ארכיון",
			icon: <ShieldCheck className="w-6 h-6 " />,
			page: ArchiveViewers,
			nameId: "admins",
			data: archiveViewers,
			updateData: updateArchiveViewers,
		},
	];
	// admins: every screen; archive viewers: the tasks archive only
	const sections = isAdmin ? allSections : allSections.filter((section) => section.id === 6);

	function handleSectionChange(id) {
		if (id === selected) return;
		if (sectionHasChanges) {
			setConfirmation(id);
		} else {
			changeSection(id);
		}
	}

	function changeSection(id) {
		setConfirmation(null);
		setSectionHasChanges(false);
		if (id === "close") {
			// "then": where the top bar asked to go after closing (home / links)
			closePopup(requested?.id === "close" ? requested?.then : undefined);
			return;
		}
		setSelected(id);
	}

	// a screen picked in the top navigation bar
	const lastRequest = useRef(requested?.n);
	useEffect(() => {
		if (!requested || requested.n === lastRequest.current) return;
		lastRequest.current = requested.n;
		if (requested.id === "close" || sections.some((section) => section.id === requested.id)) {
			handleSectionChange(requested.id);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [requested]);

	useEffect(() => {
		onSelectedChange?.(selected);
	}, [selected, onSelectedChange]);

	const selectedSection = sections?.find((section) => section?.id === selected) ?? sections[0];
	const group = SECTION_GROUPS.find((g) => g.sections.includes(selectedSection?.id));

	return (
		<>
			{confirmation && (
				<ConfirmPopup
					selectedSection={selectedSection}
					primaryAction={() => changeSection(confirmation)}
					closePopup={() => setConfirmation(null)}
				/>
			)}
			<FocusTrap
				className="fixed inset-x-0 bottom-0 top-[96px] z-40 bg-canvas"
				dependencies={[selected, adminMenu]}
			>
				{/* the whole management page scrolls (popups inside the screens cover this area) */}
				<div id="settings-section" className="relative h-full w-full overflow-y-auto scroll-smooth overscroll-contain">
				<div className="min-h-full w-full max-w-[1320px] mx-auto px-6 lg:px-10 py-6 flex flex-col gap-5">
					{/* page header */}
					<div className="flex items-center justify-between gap-4">
						<div className="flex items-center gap-4">
							<span className="w-12 h-12 rounded-2xl bg-white border border-line shadow-card text-blue flex items-center justify-center [&_svg]:w-6 [&_svg]:h-6">
								{selectedSection?.icon}
							</span>
							<div className="flex flex-col gap-1">
								<div className="flex items-center gap-1 text-sm text-lightGray">
									<span>ניהול</span>
									{group && (
										<>
										<ChevronLeft className="w-4 h-4" />
										<span>{group.title}</span>
										</>
									)}
								</div>
								<h1 className="text-lg text-dark font-semibold tracking-tight leading-none">
									{selectedSection?.title}
								</h1>
							</div>
						</div>
					</div>

					{/* screen: grows with its content */}
					<section className="flex-1 w-full bg-white border border-line rounded-3xl shadow-card text-dark px-8 pt-8 pb-6 flex flex-col">
						<div className="w-full flex-1 flex flex-col">
							{selected && (
								<selectedSection.page
									key={JSON.stringify(selectedSection?.data)}
									{...{ [selectedSection?.nameId]: selectedSection?.data }}
									{...(selectedSection?.extraProps ?? {})}
									closePopup={() => handleSectionChange("close")}
									user={user}
									updateData={selectedSection?.updateData}
									setSectionHasChanges={setSectionHasChanges}
								/>
							)}
						</div>
					</section>
				</div>
				</div>
			</FocusTrap>
		</>
	);
}
