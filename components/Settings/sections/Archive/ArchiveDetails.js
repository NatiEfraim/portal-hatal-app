import clsx from "clsx";
import { useRef, useState } from "react";
import { Download, ImageOff, MessageCircle, Mic, Paperclip } from "lucide-react";
import Close from "@components/ui/Close";
import FocusTrap from "@components/ui/FocusTrap";
import Button from "@components/ui/Button";
import {
	REASONS,
	TASK_STATUS,
	UNKNOWN_USER,
	formatDate,
	formatDuration,
	htmlToText,
	performedBy,
	typeById,
} from "./archiveConfig";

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

/* Names as avatar chips (assignees, managers) */
function People({ title, names }) {
	if (!Array.isArray(names) || !names.length) return null;
	return (
		<Section title={title}>
			<div className="flex flex-wrap gap-2">
				{names.map((name, index) => (
					<span key={`${name}-${index}`} className="flex items-center gap-2 bg-settingsBg rounded-full py-1 pr-1 pl-3 text-base">
						<span className="w-7 h-7 rounded-full bg-blue text-white text-[0.95rem] flex items-center justify-center">
							{name?.trim()?.[0]}
						</span>
						{name}
					</span>
				))}
			</div>
		</Section>
	);
}

/* ---------- chat attachments ---------- */

/* An imported file that is not an image: a download link */
function FileLink({ file }) {
	return (
		<a
			href={file.url}
			target="_blank"
			rel="noreferrer"
			download={file.name}
			className="flex items-center gap-1.5 text-[0.95rem] text-blue bg-primarySoft rounded-md py-1 px-2 hover:underline"
		>
			<Download className="w-4 h-4" aria-hidden="true" />
			<span dir="ltr">{file.name}</span>
		</a>
	);
}

/*
 * A voice recording: a player with its length and a download link next to it. Not every format plays in
 * every browser (webm / ogg / opus not in Safari, amr / caf / 3gp almost nowhere), so a recording the
 * browser cannot play falls back to the download link alone.
 */
function VoicePlayer({ file }) {
	const [failed, setFailed] = useState(false);
	if (failed) return <FileLink file={file} />;
	return (
		<div className="flex items-center gap-2 bg-primarySoft rounded-md py-1 px-2">
			<Mic className="w-4 h-4 text-blue shrink-0" aria-hidden="true" />
			<audio
				controls
				preload="none"
				src={file.url}
				title={file.name}
				className="h-8 max-w-[260px]"
				onError={() => setFailed(true)}
			/>
			<span dir="ltr" className="text-[0.85rem] text-lightGray whitespace-nowrap">
				{formatDuration(file.duration)}
			</span>
			<a
				href={file.url}
				target="_blank"
				rel="noreferrer"
				download={file.name}
				title={`הורדה · ${file.name}`}
				className="text-blue outline-none focus-visible:ring-2 focus-visible:ring-blue rounded"
			>
				<Download className="w-4 h-4" aria-hidden="true" />
			</a>
		</div>
	);
}

/* Imported images as thumbnails, recordings as players, other files as download links, not-imported files by name */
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
					{others.map((file, i) => {
						if (file.url && file.is_voice) return <VoicePlayer key={i} file={file} />;
						if (file.url) return <FileLink key={i} file={file} />;
						const Icon = file.is_image ? ImageOff : file.is_voice ? Mic : Paperclip;
						return (
							<span
								key={i}
								title="הקובץ עדיין לא יובא לארכיון"
								className="flex items-center gap-1.5 text-[0.95rem] text-lightGray bg-settingsBg rounded-md py-1 px-2"
							>
								<Icon className="w-4 h-4" aria-hidden="true" />
								<span dir="ltr">{file.name}</span>
								<span className="text-[0.75rem]">(לא יובא)</span>
							</span>
						);
					})}
				</div>
			)}
		</div>
	);
}

/* ---------- chat messages ---------- */

/* "@שם מלא" and "@כולם" in a message text, in blue. Names may contain spaces, so the full strings are matched. */
function highlightMentions(text, mentions = [], mentionsAll = false) {
	const names = [...mentions, ...(mentionsAll ? ["כולם"] : [])]
		.filter((name) => typeof name === "string" && name)
		.sort((a, b) => b.length - a.length);
	if (!names.length) return text;
	const escaped = names.map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
	const parts = text.split(new RegExp(`(@(?:${escaped.join("|")}))`, "g"));
	return parts.map((part, i) =>
		part.startsWith("@") && names.includes(part.slice(1)) ? (
			<mark key={i} className="bg-transparent text-blue font-medium">
				{part}
			</mark>
		) : (
			part
		)
	);
}

/* [{emoji, who}] -> one entry per emoji with everyone who reacted with it */
function groupReactions(reactions) {
	const groups = {};
	for (const reaction of Array.isArray(reactions) ? reactions : []) {
		if (!reaction?.emoji) continue;
		groups[reaction.emoji] ??= { emoji: reaction.emoji, who: [] };
		groups[reaction.emoji].who.push(reaction.who ?? UNKNOWN_USER);
	}
	return Object.values(groups);
}

/*
 * One chat message. Messages of tasks imported before the chat format changed have only who / at / text /
 * attachments, so every newer field falls back to null or [].
 */
function Message({ message, highlighted, onQuoteClick }) {
	const text = message?.text ?? "";
	const deleted = Boolean(message?.deleted_at);
	const reactions = groupReactions(message?.reactions);
	const id = message?.uuid ? `msg-${message.uuid}` : undefined;

	if (message?.system === true) {
		return (
			<div id={id} className="flex justify-center items-center gap-2 flex-wrap text-center text-[0.95rem] text-lightGray py-1">
				<span>{text}</span>
				<span className="whitespace-nowrap">· {formatDate(message?.at)}</span>
			</div>
		);
	}

	return (
		<div id={id} className="flex items-start gap-3">
			<span className="w-8 h-8 shrink-0 rounded-full bg-blue text-white text-[0.95rem] flex items-center justify-center">
				{message?.who?.trim()?.[0]}
			</span>
			<div
				className={clsx(
					"flex-1 min-w-0 bg-white rounded-lg shadow-card py-2 px-3 transition-shadow duration-500",
					highlighted && "ring-2 ring-blue"
				)}
			>
				<div className="flex justify-between gap-4">
					<span className="text-[1rem] font-medium text-blue">{message?.who}</span>
					<span className="flex items-center gap-2 text-[0.95rem] text-lightGray whitespace-nowrap">
						{message?.edited_at && !deleted && (
							<span title={`נערכה · ${formatDate(message.edited_at)}`} className="text-[0.8rem]">
								נערכה
							</span>
						)}
						{formatDate(message?.at)}
					</span>
				</div>

				{message?.reply_to && (
					<button
						type="button"
						onClick={() => onQuoteClick(message.reply_to?.uuid)}
						title="מעבר להודעה המקורית"
						className="w-full text-right mt-1.5 border-r-2 border-blue bg-settingsBg rounded-md py-1 px-2 outline-none focus-visible:ring-2 focus-visible:ring-blue"
					>
						<span className="block text-[0.9rem] font-medium text-dark truncate">{message.reply_to?.who}</span>
						<span className="block text-[0.9rem] text-lightGray truncate">{message.reply_to?.text}</span>
					</button>
				)}

				{deleted ? (
					<div className="mt-1">
						<p className="text-base italic text-lightGray">ההודעה נמחקה</p>
						<p className="text-[0.85rem] text-lightGray">
							{message?.deleted_by ? `ע״י ${message.deleted_by} · ` : ""}
							{formatDate(message.deleted_at)}
						</p>
					</div>
				) : (
					text && (
						<p className="text-base text-dark whitespace-pre-line break-words mt-1">
							{highlightMentions(text, message?.mentions ?? [], message?.mentions_all === true)}
						</p>
					)
				)}

				{/* the archive keeps the files of a deleted message on purpose, so they stay visible under the notice */}
				{message?.attachments?.length > 0 && <Attachments list={message.attachments} />}

				{reactions.length > 0 && (
					<div className="flex flex-wrap gap-1.5 mt-2">
						{reactions.map((group) => (
							<span key={group.emoji} title={group.who.join(", ")} className="text-sm bg-settingsBg rounded-full px-2 py-0.5">
								{group.emoji}
								{group.who.length > 1 ? ` ${group.who.length}` : ""}
							</span>
						))}
					</div>
				)}
			</div>
		</div>
	);
}

/* The chat of a task or a ticket, as exported from the app (oldest first) */
function Chat({ messages, title, emptyText }) {
	const boxRef = useRef(null);
	const [highlighted, setHighlighted] = useState(null);

	/* a quoted message scrolls the chat box to the original and marks it for a moment */
	function scrollToMessage(uuid) {
		const box = boxRef.current;
		const target = uuid ? document.getElementById(`msg-${uuid}`) : null;
		if (!box || !target) return;
		const offset = target.getBoundingClientRect().top - box.getBoundingClientRect().top;
		box.scrollTo({
			top: box.scrollTop + offset - box.clientHeight / 2 + target.clientHeight / 2,
			behavior: "smooth",
		});
		setHighlighted(uuid);
		setTimeout(() => setHighlighted((current) => (current === uuid ? null : current)), 1500);
	}

	return (
		<Section title={`${title} (${messages.length})`}>
			{messages.length ? (
				<div ref={boxRef} className="flex flex-col gap-2 bg-settingsBg bg-opacity-45 rounded-xl p-4 max-h-[320px] overflow-y-auto scrollbar">
					{messages.map((message, index) => (
						<Message
							key={message?.uuid ?? index}
							message={message}
							highlighted={Boolean(message?.uuid) && highlighted === message.uuid}
							onQuoteClick={scrollToMessage}
						/>
					))}
				</div>
			) : (
				<div className="flex items-center gap-2 text-base text-lightGray">
					<MessageCircle className="w-5 h-5" /> {emptyText}
				</div>
			)}
		</Section>
	);
}

/* ---------- item kinds ---------- */

/* Requests to move the task's due date, oldest first; the status arrives in Hebrew from the API */
function DueDateRequests({ list }) {
	return (
		<Section title={`בקשות לשינוי תאריך היעד (${list.length})`}>
			<ul className="flex flex-col gap-2">
				{list.map((request, index) => (
					<li key={index} className="bg-settingsBg bg-opacity-45 rounded-lg py-2 px-3 flex flex-col gap-1">
						<div className="flex justify-between gap-4 flex-wrap">
							<span className="text-base font-medium">
								{formatDate(request?.original_due_at, false)} ← {formatDate(request?.requested_due_at, false)}
							</span>
							{request?.status && (
								<span className="text-[0.75rem] font-medium px-2 py-1 rounded-full bg-[#7878781A] text-lightGray">
									{request.status}
								</span>
							)}
						</div>
						<div className="text-[1rem] text-dark">
							<span className="text-blue">{request?.requested_by}</span>
							{request?.note ? ` · ${request.note}` : ""}
							{request?.at && <span className="text-lightGray"> · {formatDate(request.at)}</span>}
						</div>
						{(request?.reviewed_by || request?.review_note) && (
							<div className="text-[1rem] text-dark">
								<span className="text-lightGray">מענה: </span>
								{request?.reviewed_by && <span className="text-blue">{request.reviewed_by}</span>}
								{request?.review_note ? ` · ${request.review_note}` : ""}
							</div>
						)}
					</li>
				))}
			</ul>
		</Section>
	);
}

function TaskDetails({ payload }) {
	const history = Array.isArray(payload?.history) ? [...payload.history].reverse() : [];
	const chat = Array.isArray(payload?.chat) ? payload.chat : [];
	const requests = Array.isArray(payload?.due_date_requests) ? payload.due_date_requests : [];
	return (
		<>
			<div className="grid grid-cols-2 gap-x-8 gap-y-4">
				<Field label="סטטוס אחרון">{TASK_STATUS[payload?.status] ?? payload?.status}</Field>
				<Field label="נפתחה ע״י">{payload?.creator}</Field>
				<Field label="תאריך פתיחה">{formatDate(payload?.opened_at)}</Field>
				<Field label="תאריך יעד">{formatDate(payload?.due_at, false)}</Field>
				<Field label="תאריך סגירה">{formatDate(payload?.closed_at)}</Field>
			</div>
			<People title="מבצעי המשימה" names={payload?.assignees} />
			<People title="מנהלי המשימה" names={payload?.managers} />
			{requests.length > 0 && <DueDateRequests list={requests} />}
			<Chat messages={chat} title="צ׳אט המשימה" emptyText="אין הודעות בצ׳אט של משימה זו" />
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

/* A support ticket closed in the app: its details, then the same chat as a task */
function TicketDetails({ payload }) {
	const chat = Array.isArray(payload?.chat) ? payload.chat : [];
	return (
		<>
			<div className="grid grid-cols-2 gap-x-8 gap-y-4">
				<Field label="מספר פנייה">{payload?.serial_number}</Field>
				<Field label="נפתחה ע״י">{payload?.user}</Field>
				<Field label="תאריך פתיחה">{formatDate(payload?.opened_at)}</Field>
				<Field label="תאריך סגירה">{formatDate(payload?.closed_at)}</Field>
			</div>
			<Chat messages={chat} title="צ׳אט הפנייה" emptyText="אין הודעות בצ׳אט של פנייה זו" />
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
	const who = performedBy(item);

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
						<Field label={who.label}>{who.name}</Field>
						<Field label="תאריך">{formatDate(item?.archived_at)}</Field>
						<Field label="מקור">{item?.source === "app" ? "אפליקציה" : "פורטל WEB"}</Field>
						{item?.imported_at && <Field label="יובא לארכיון">{formatDate(item?.imported_at, false)}</Field>}
					</div>

					{item?.description && <p className="text-base text-dark">{item.description}</p>}

					{item?.type === "task" && <TaskDetails payload={item?.payload} />}
					{item?.type === "ticket" && <TicketDetails payload={item?.payload} />}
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
