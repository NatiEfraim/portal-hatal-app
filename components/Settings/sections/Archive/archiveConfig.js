import {
	FolderTree,
	Image as ImageIcon,
	Info,
	Link,
	ListChecks,
	Megaphone,
	Newspaper,
	Ticket,
	UserRound,
	Users,
} from "lucide-react";

/* Types shown in the archive, in display order. "app" items come from the mobile app. */
export const ARCHIVE_TYPES = [
	{ id: "task", label: "משימות", single: "משימה", icon: ListChecks, source: "app" },
	{ id: "ticket", label: "פניות", single: "פנייה", icon: Ticket, source: "app" },
	{ id: "post", label: "כתבות", single: "כתבה", icon: Newspaper, source: "app" },
	{ id: "announcement", label: "הכרזות", single: "הכרזה", icon: Megaphone, source: "app" },
	{ id: "info", label: "מידע", single: "דף מידע", icon: Info, source: "app" },
	{ id: "category", label: "קטגוריות", single: "קטגוריה", icon: FolderTree, source: "app" },
	{ id: "user", label: "משתמשים", single: "משתמש", icon: Users, source: "app" },
	{ id: "website", label: "קישורים", single: "קישור", icon: Link, source: "web" },
	{ id: "header_icon", label: "אייקונים", single: "אייקון בכותרת", icon: ImageIcon, source: "web" },
	{ id: "admin", label: "מנהלי מערכת", single: "מנהל מערכת", icon: UserRound, source: "web" },
];

export const typeById = (id) =>
	ARCHIVE_TYPES.find((type) => type.id === id) ?? {
		id,
		label: id,
		single: id,
		icon: Info,
		source: "app",
	};

export const REASONS = {
	deleted: { label: "נמחק", by: "נמחק ע״י" },
	closed: { label: "נסגר", by: "נסגר ע״י" },
};

export const UNKNOWN_USER = "משתמש לא מוכר";

/*
 * Who the list row and the details header name for an item. A support ticket's export does not say
 * who closed it (performed_by is always null), so the ticket shows who opened it instead of "המערכת".
 */
export function performedBy(item) {
	if (item?.type === "ticket") {
		return { label: "נפתחה ע״י", name: item?.payload?.user || UNKNOWN_USER };
	}
	const reason = REASONS[item?.reason] ?? REASONS.deleted;
	return { label: reason.by, name: item?.performed_by?.full_name || "המערכת" };
}

export const TASK_STATUS = {
	in_progress: "בתהליך",
	waiting_approval: "ממתין לאישור",
	exception: "בחריגה",
	done: "הסתיימה",
	cancelled: "בוטלה",
};

export function formatDate(value, withTime = true) {
	if (!value) return "";
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return String(value);
	const pad = (n) => String(n).padStart(2, "0");
	const day = `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
	return withTime ? `${day} · ${pad(date.getHours())}:${pad(date.getMinutes())}` : day;
}

/* Length of a voice recording, "m:ss" */
export function formatDuration(seconds) {
	const total = Math.max(0, Math.round(Number(seconds) || 0));
	return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

/* Plain text from HTML content (articles / info pages), without rendering any markup. */
export function htmlToText(html) {
	if (!html) return "";
	const doc = new DOMParser().parseFromString(String(html), "text/html");
	return doc.body.textContent?.replace(/\s+\n/g, "\n").trim() ?? "";
}
