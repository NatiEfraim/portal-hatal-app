import clsx from "clsx";
import { Download, ImageOff, MessageCircle, Paperclip } from "lucide-react";
import Close from "@components/ui/Close";
import FocusTrap from "@components/ui/FocusTrap";
import Button from "@components/ui/Button";
import { REASONS, TASK_STATUS, formatDate, htmlToText, typeById } from "./archiveConfig";

function Field({ label, children }) {
	if (children === undefined || children === null || children === "") return null;
	return (
		<div className="flex flex-col gap-1 min-w-0">
			<span className="text-sm text-lightGray">{label}</span>
			<span className="text-base font-medium text-dark break-words">{children}</span>
		</div>
	);
}

function Section({ title, children }) {
	return (
		<div className="flex flex-col gap-3">
			<h3 className="text-m font-semibold text-dark tracking-tight">{title}</h3>
			{children}
		</div>
	);
}

/* Chat attachments: imported images as thumbnails, other files as download links, not-imported files by name */
function Attachments({ list }) {
	const items = list.map((a) => (typeof a === "string" ? { name: a } : a ?? {}));
	const images = items.filter((a) => a.url && a.is_image);
	const others = items.filter((a) => !(a.url && a.is_image));
	return (
		<div className="flex flex-col gap-2 mt-2">
			{images.length > 0 && (
				<div className="flex flex-wrap gap-2">
					{images.map((file, i) => (
						<a
							key={i}
							href={file.url}
							target="_blank"
							rel="noreferrer"
							title={file.name}
							className="block w-28 h-28 rounded-lg overflow-hidden border border-line bg-settingsBg hover:shadow-card transition outline-none focus-visible:ring-2 focus-visible:ring-blue"
						>
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img src={file.url} alt={file.name} className="w-full h-full object-cover" loading="lazy" />
						</a>
					))}
				</div>
			)}
			{others.length > 0 && (
				<div className="flex flex-wrap gap-2">
					{others.map((file, i) =>
						file.url ? (
							<a
								key={i}
								href={file.url}
								target="_blank"
								rel="noreferrer"
								download={file.name}
								className="flex items-center gap-1.5 text-[0.95rem] text-blue bg-primarySoft rounded-md py-1 px-2 hover:underline"
							>
								<Download className="w-4 h-4" aria-hidden="true" />
								<span dir="ltr">{file.name}</span>
							</a>
						) : (
							<span
								key={i}
								title="הקובץ עדיין לא יובא לארכיון"
								className="flex items-center gap-1.5 text-[0.95rem] text-lightGray bg-settingsBg rounded-md py-1 px-2"
							>
								{file.is_image ? <ImageOff className="w-4 h-4" aria-hidden="true" /> : <Paperclip className="w-4 h-4" aria-hidden="true" />}
								<span dir="ltr">{file.name}</span>
								<span className="text-[0.75rem]">(לא יובא)</span>
							</span>
						)
					)}
				</div>
			)}
		</div>
	);
}

/* The task's chat messages, as exported from the app (oldest first) */
function TaskChat({ messages }) {
	return (
		<Section title={`צ׳אט המשימה (${messages.length})`}>
			{messages.length ? (
				<div className="flex flex-col gap-2 bg-settingsBg bg-opacity-45 rounded-xl p-4 max-h-[320px] overflow-y-auto scrollbar">
					{messages.map((message, index) => (
						<div key={index} className="flex items-start gap-3">
							<span className="w-8 h-8 shrink-0 rounded-full bg-blue text-white text-[0.95rem] flex items-center justify-center">
								{message?.who?.trim()?.[0]}
							</span>
							<div className="flex-1 min-w-0 bg-white rounded-lg shadow-card py-2 px-3">
								<div className="flex justify-between gap-4">
									<span className="text-[1rem] font-medium text-blue">{message?.who}</span>
									<span className="text-[0.95rem] text-lightGray whitespace-nowrap">{formatDate(message?.at)}</span>
								</div>
								{message?.text && <p className="text-base text-dark whitespace-pre-line break-words mt-1">{message.text}</p>}
								{message?.attachments?.length > 0 && <Attachments list={message.attachments} />}
							</div>
						</div>
					))}
				</div>
			) : (
				<div className="flex items-center gap-2 text-base text-lightGray">
					<MessageCircle className="w-5 h-5" /> אין הודעות בצ׳אט של משימה זו
				</div>
			)}
		</Section>
	);
}

function TaskDetails({ payload }) {
	const history = Array.isArray(payload?.history) ? [...payload.history].reverse() : [];
	const chat = Array.isArray(payload?.chat) ? payload.chat : [];
	return (
		<>
			<div className="grid grid-cols-2 gap-x-8 gap-y-4">
				<Field label="סטטוס אחרון">{TASK_STATUS[payload?.status] ?? payload?.status}</Field>
				<Field label="נפתחה ע״י">{payload?.creator}</Field>
				<Field label="תאריך פתיחה">{formatDate(payload?.opened_at)}</Field>
				<Field label="תאריך יעד">{formatDate(payload?.due_at, false)}</Field>
			</div>
			{payload?.assignees?.length > 0 && (
				<Section title="מבצעי המשימה">
					<div className="flex flex-wrap gap-2">
						{payload.assignees.map((name) => (
							<span key={name} className="flex items-center gap-2 bg-settingsBg rounded-full py-1 pr-1 pl-3 text-base">
								<span className="w-7 h-7 rounded-full bg-blue text-white text-[0.95rem] flex items-center justify-center">
									{name?.trim()?.[0]}
								</span>
								{name}
							</span>
						))}
					</div>
				</Section>
			)}
			<TaskChat messages={chat} />
			{history.length > 0 && (
				<Section title="היסטוריית המשימה">
					<ol className="flex flex-col gap-2 border-r-2 border-[#2884F433] pr-4">
						{history.map((entry, index) => (
							<li key={index} className="relative bg-settingsBg bg-opacity-45 rounded-lg py-2 px-3">
								<span className="absolute -right-[1.45rem] top-4 w-3 h-3 rounded-full bg-blue" />
								<div className="flex justify-between gap-4">
									<span className="text-base font-medium">{entry?.what}</span>
									<span className="text-[1rem] text-lightGray whitespace-nowrap">{formatDate(entry?.at)}</span>
								</div>
								{entry?.detail && <div className="text-[1rem] text-dark mt-1">{entry.detail}</div>}
								<div className="text-[1rem] text-blue mt-1">{entry?.who}</div>
							</li>
						))}
					</ol>
				</Section>
			)}
		</>
	);
}

function ContentDetails({ payload }) {
	const text = htmlToText(payload?.content);
	return (
		<>
			<div className="grid grid-cols-2 gap-x-8 gap-y-4">
				<Field label="קטגוריה">{payload?.category}</Field>
				<Field label="תאריך פרסום">{formatDate(payload?.published_at)}</Field>
				<Field label="אישור קריאה">
					{payload?.required_approval === undefined
						? undefined
						: payload.required_approval
						? `נדרש · ${payload?.approved_count ?? 0} אישרו`
						: "לא נדרש"}
				</Field>
			</div>
			{text && (
				<Section title="תוכן">
					<p className="text-base whitespace-pre-line bg-settingsBg bg-opacity-45 rounded-lg p-4 max-h-[240px] overflow-y-auto">
						{text}
					</p>
				</Section>
			)}
		</>
	);
}

function WebDetails({ item }) {
	const p = item?.payload ?? {};
	return (
		<div className="flex gap-6 items-start">
			{p?.image && (
				// eslint-disable-next-line @next/next/no-img-element
				<img src={p.image} alt="" className="w-24 h-24 object-contain rounded-lg bg-settingsBg p-2 shrink-0" />
			)}
			<div className="grid grid-cols-2 gap-x-8 gap-y-4 flex-1">
				<Field label="שם">{p?.name ?? p?.full_name}</Field>
				<Field label="קישור">{p?.link}</Field>
				<Field label="מספר אישי">{p?.personal_number}</Field>
				<Field label="תיאור">{p?.description}</Field>
			</div>
		</div>
	);
}

export default function ArchiveDetails({ item, closePopup }) {
	const type = typeById(item?.type);
	const TypeIcon = type.icon;
	const reason = REASONS[item?.reason] ?? REASONS.deleted;

	return (
		<FocusTrap className="w-full h-full absolute inset-0 flex justify-center items-center bg-[#0F172A66] backdrop-blur-sm z-40">
			<div className="relative bg-white w-3/4 max-w-[980px] max-h-[92%] overflow-y-auto scrollbar rounded-3xl shadow-popup flex py-8 ~px-4/8 border border-line">
				<Close action={closePopup} />
				<div className="w-full flex flex-col gap-8">
					<div className="flex items-center gap-4 pl-10">
						<div className="w-12 h-12 shrink-0 rounded-2xl bg-primarySoft text-blue flex items-center justify-center">
							<TypeIcon className="w-6 h-6" />
						</div>
						<div className="min-w-0">
							<h1 className="text-ml font-semibold text-dark truncate">{item?.title}</h1>
							<div className="flex gap-2 mt-1 flex-wrap">
								<span className="text-[0.75rem] font-medium px-2 py-1 rounded-full bg-primarySoft text-blue">{type.single}</span>
								<span
									className={clsx(
										"text-[0.75rem] font-medium px-2 py-1 rounded-full",
										item?.reason === "closed"
											? "bg-[#7878781A] text-lightGray"
											: "bg-lightRed text-red"
									)}
								>
									{reason.label}
								</span>
							</div>
						</div>
					</div>

					<div className="grid grid-cols-3 gap-x-8 gap-y-4 bg-settingsBg border border-line rounded-2xl p-5">
						<Field label={reason.by}>{item?.performed_by?.full_name || "המערכת"}</Field>
						<Field label="תאריך">{formatDate(item?.archived_at)}</Field>
						<Field label="מקור">{item?.source === "app" ? "אפליקציה" : "פורטל WEB"}</Field>
						{item?.imported_at && <Field label="יובא לארכיון">{formatDate(item?.imported_at, false)}</Field>}
					</div>

					{item?.description && <p className="text-base text-dark">{item.description}</p>}

					{item?.type === "task" && <TaskDetails payload={item?.payload} />}
					{["post", "announcement", "info"].includes(item?.type) && <ContentDetails payload={item?.payload} />}
					{["website", "header_icon", "admin", "user", "category"].includes(item?.type) && <WebDetails item={item} />}

					<div className="flex gap-2 justify-end pt-2">
						<Button
							className="text-dark border border-line bg-white text-base font-medium px-5"
							onClick={closePopup}
						>
							סגור
						</Button>
					</div>
				</div>
			</div>
		</FocusTrap>
	);
}
