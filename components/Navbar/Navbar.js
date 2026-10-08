"use client";
import clsx from "clsx";
import Image from "next/image";
import {
	Archive as ArchiveIcon,
	Home,
	Link,
	Menu,
	Quote,
	ShieldCheck,
	SlidersHorizontal,
	Sparkles,
	UsersRound,
	X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const ROLE_LABELS = {
	admin: "מנהל מערכת",
	archive_viewer: "צפייה בארכיון משימות",
};

/* Management screens (ids match the screens in Settings), grouped as in the side menu */
const GROUPS = [
	{
		id: "content",
		title: "ניהול תוכן",
		items: [
			{ id: 1, title: "כותרת ראשית", icon: Sparkles },
			{ id: 2, title: "כללי", icon: Quote },
			{ id: 3, title: 'ראש החט"ל', icon: SlidersHorizontal },
			{ id: 5, title: "ניהול קישורים", icon: Link },
		],
	},
	{
		id: "users",
		title: "משתמשים והרשאות",
		items: [
			{ id: 4, title: "מנהלי מערכת", icon: UsersRound },
			{ id: 7, title: "הרשאות ארכיון משימות", icon: ShieldCheck },
		],
	},
];

const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2";

function DrawerItem({ active, icon: Icon, onClick, children }) {
	return (
		<li>
			<button
				type="button"
				onClick={onClick}
				aria-current={active ? "page" : undefined}
				className={clsx(
					"relative w-full h-11 flex items-center gap-3 px-3 rounded-lg text-[0.95rem] text-right transition-colors duration-150",
					focusRing,
					active ? "bg-primarySoft text-blue font-semibold" : "text-[#334155] hover:bg-settingsBg hover:text-dark"
				)}
			>
				{/* active marker on the start (right) edge */}
				<span
					aria-hidden="true"
					className={clsx("absolute right-0 top-2 bottom-2 w-[3px] rounded-full", active ? "bg-blue" : "bg-transparent")}
				/>
				<Icon className={clsx("w-5 h-5 shrink-0", active ? "text-blue" : "text-lightGray")} aria-hidden="true" />
				<span className="truncate">{children}</span>
			</button>
		</li>
	);
}

/* Accessible side menu to the management screens (admin: all, archive_viewer: tasks archive only, others: none) */
function Drawer({ open, onClose, user, role, activeSection, onNavigate, returnFocusRef }) {
	const panelRef = useRef(null);
	const isAdmin = role === "admin";

	useEffect(() => {
		if (!open) return;
		const panel = panelRef.current;
		const returnTarget = returnFocusRef.current;
		const focusables = () =>
			[...(panel?.querySelectorAll("button, [href], [tabindex]:not([tabindex='-1'])") ?? [])].filter(
				(el) => !el.disabled
			);
		requestAnimationFrame(() => focusables()[0]?.focus());

		const onKey = (event) => {
			if (event.key === "Escape") {
				event.preventDefault();
				onClose();
				return;
			}
			if (event.key !== "Tab") return;
			const items = focusables();
			if (!items.length) return;
			const first = items[0];
			const last = items[items.length - 1];
			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		};
		document.addEventListener("keydown", onKey);
		return () => {
			document.removeEventListener("keydown", onKey);
			returnTarget?.focus();
		};
	}, [open, onClose, returnFocusRef]);

	function go(target) {
		onClose();
		onNavigate(target);
	}

	return (
		<div className={clsx("fixed inset-0 z-[60] font-main", open ? "visible" : "invisible pointer-events-none")} aria-hidden={!open}>
			{/* backdrop */}
			<div
				onClick={onClose}
				className={clsx(
					"absolute inset-0 bg-[#0F172A66] backdrop-blur-[2px] transition-opacity duration-300",
					open ? "opacity-100" : "opacity-0"
				)}
			/>
			{/* panel */}
			<aside
				ref={panelRef}
				role="dialog"
				aria-modal="true"
				aria-label="תפריט ניהול"
				className={clsx(
					"absolute top-0 right-0 h-full w-[320px] max-w-[88vw] bg-white shadow-popup flex flex-col",
					"transition-transform duration-300 ease-out",
					open ? "translate-x-0" : "translate-x-full"
				)}
			>
				<div className="h-[96px] shrink-0 flex items-center justify-between px-6 border-b border-line">
					<div className="flex flex-col leading-tight">
						<span className="text-m font-bold text-dark">פורטל חט"ל</span>
						<span className="text-sm text-lightGray">תפריט ניהול</span>
					</div>
					<button
						type="button"
						onClick={onClose}
						aria-label="סגירת התפריט"
						className={clsx("w-10 h-10 rounded-lg flex items-center justify-center text-lightGray hover:bg-settingsBg hover:text-dark transition-colors", focusRing)}
					>
						<X className="w-5 h-5" aria-hidden="true" />
					</button>
				</div>

				<nav className="flex-1 overflow-y-auto px-4 py-5 flex flex-col gap-6" aria-label="ניווט ניהול">
					<ul className="flex flex-col gap-1">
						<DrawerItem active={!activeSection} icon={Home} onClick={() => go("home")}>
							דף הבית
						</DrawerItem>
					</ul>

					{isAdmin &&
						GROUPS.map((group) => (
							<div key={group.id} className="flex flex-col gap-2">
								<h2 className="px-3 text-[0.75rem] font-semibold text-lightGray tracking-wide">{group.title}</h2>
								<ul className="flex flex-col gap-1">
									{group.items.map((item) => (
										<DrawerItem
											key={item.id}
											active={activeSection === item.id}
											icon={item.icon}
											onClick={() => go(item.id)}
										>
											{item.title}
										</DrawerItem>
									))}
								</ul>
							</div>
						))}

					<div className="flex flex-col gap-2 pt-5 border-t border-line">
						<ul className="flex flex-col gap-1">
							<DrawerItem active={activeSection === 6} icon={ArchiveIcon} onClick={() => go(6)}>
								{isAdmin ? "ארכיון" : "ארכיון משימות"}
							</DrawerItem>
						</ul>
					</div>
				</nav>

				{user && (
					<div className="shrink-0 border-t border-line px-6 py-4 flex items-center gap-3">
						<span
							aria-hidden="true"
							className="w-10 h-10 rounded-full bg-primarySoft text-blue font-semibold flex items-center justify-center"
						>
							{user?.full_name?.trim()?.[0]}
						</span>
						<span className="flex flex-col leading-tight min-w-0">
							<span className="text-[0.95rem] font-semibold text-dark truncate">{user?.full_name}</span>
							{ROLE_LABELS[role] && <span className="text-[0.8125rem] text-lightGray">{ROLE_LABELS[role]}</span>}
						</span>
					</div>
				)}
			</aside>
		</div>
	);
}

/* Portal header (title, description, emblems); admins and archive viewers also get the menu button */
export default function Navbar({ description, icons, user, role, activeSection, onNavigate }) {
	const [open, setOpen] = useState(false);
	const close = useCallback(() => setOpen(false), []);
	const buttonRef = useRef(null);
	const canManage = role === "admin" || role === "archive_viewer";

	return (
		<>
			<a
				href="#main-content"
				className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[70] focus:bg-blue focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-popup"
			>
				דילוג לתוכן הראשי
			</a>
			<header className="relative z-50 w-full h-[96px] border-b border-white/30 font-main">
				<div className="h-full w-full ~px-7/14 flex items-center justify-between gap-6">
					<div className="flex items-center gap-5 min-w-0">
						{canManage && (
							<button
								ref={buttonRef}
								type="button"
								onClick={() => setOpen(true)}
								aria-label="פתיחת תפריט ניהול"
								aria-expanded={open}
								aria-haspopup="dialog"
								className="w-11 h-11 shrink-0 rounded-lg flex items-center justify-center text-white bg-transparent hover:bg-white hover:text-dark transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-white/90"
							>
								<Menu className="w-6 h-6" aria-hidden="true" />
							</button>
						)}
						{canManage && <span aria-hidden="true" className="w-px h-8 bg-white/25" />}
						<button
							type="button"
							onClick={() => onNavigate("home")}
							aria-label='פורטל חט"ל – דף הבית'
							className="flex items-center gap-4 shrink-0 rounded-lg text-right outline-none focus-visible:ring-2 focus-visible:ring-white/90"
						>
							<span aria-hidden="true" className="hidden settingsMenuSmall:block w-1.5 h-11 rounded-full bg-gradient-to-b from-[#60A5FA] to-blue" />
							<span className="flex flex-col items-start gap-0.5 leading-tight">
								<span className="text-slg font-bold text-white tracking-tight">פורטל חט"ל</span>
								{description && <span className="text-base text-white/70">{description}</span>}
							</span>
						</button>
					</div>

					<div className="flex items-center gap-5 shrink-0">
						{icons?.length > 0 && (
							<ul className="hidden settingsMenuSmall:flex items-center gap-4" dir="ltr" aria-label="סמלים">
								{icons.map((icon, i) => (
									<li key={icon?.id ?? i}>
										<Image
											src={icon?.image}
											alt=""
											width={50}
											height={50}
											className="w-auto h-auto max-w-[44px] max-h-[44px]"
										/>
									</li>
								))}
							</ul>
						)}
					</div>
				</div>
			</header>

			{canManage && (
				<Drawer
					open={open}
					onClose={close}
					user={user}
					role={role}
					activeSection={activeSection}
					onNavigate={onNavigate}
					returnFocusRef={buttonRef}
				/>
			)}
		</>
	);
}
