import clsx from "clsx";
import { ArrowRight, CheckCircle2, FileJson, Files, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "react-toastify";
import axios from "@app/lib/axios";
import Button from "@components/ui/Button";
import Close from "@components/ui/Close";
import FocusTrap from "@components/ui/FocusTrap";
import { DEFAULT_ERROR_MESSAGE } from "@utils/data";
import { formatDate } from "./archiveConfig";

/* files[].kind of the import response: the main key of the uploaded JSON */
const KIND_LABEL = { tasks: "משימות", tickets: "פניות" };
const baseName = (path) => String(path ?? "").split(/[\\/]/).pop();

/* A compact table of the tasks / tickets an import loaded */
function SummaryTable({ title, head, rows }) {
	if (!rows.length) return null;
	return (
		<div className="flex flex-col gap-1">
			<div className="text-[1rem] font-medium text-dark">{title}</div>
			<div className="max-h-[180px] overflow-y-auto scrollbar border border-line rounded-xl bg-white">
				<table className="w-full text-sm text-right">
					<thead className="text-lightGray sticky top-0 bg-white">
						<tr>
							{head.map((label) => (
								<th key={label} className="font-medium py-1.5 px-3 whitespace-nowrap">
									{label}
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						{rows.map((row, i) => (
							<tr key={i} className="border-t border-line">
								{row.map((cell, j) => (
									<td key={j} className="py-1.5 px-3 text-dark align-top">
										{cell}
									</td>
								))}
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}

/*
 * Monthly manual import of the app's JSON export (tasks.json or tickets.json). Items already archived are
 * skipped, and a task or ticket that arrives again is updated in place, so re-uploading is safe.
 */
function DataImport({ closePopup, onImported, onBack }) {
	const inputRef = useRef(null);
	const [file, setFile] = useState(null);
	const [sending, setSending] = useState(false);
	const [result, setResult] = useState(null);

	function pickFile(event) {
		const picked = event?.target?.files?.[0];
		if (!picked) return;
		if (!/\.json$/i.test(picked.name)) {
			toast.error("יש לבחור קובץ JSON");
			event.target.value = "";
			return;
		}
		setResult(null);
		setFile(picked);
	}

	async function upload() {
		if (!file) return;
		const formData = new FormData();
		formData.append("file", file);
		setSending(true);
		try {
			const response = await axios.post("/archive/import", formData);
			const data = response?.data?.data ?? {};
			setResult(data);
			if (data?.imported) {
				toast.success(`${data.imported} פריטים נקלטו בארכיון`);
			} else if (data?.skipped) {
				// a ticket closed again, or a task exported again, refreshes its existing archive entry
				toast.info(`לא נקלטו פריטים חדשים, ${data.skipped} פריטים קיימים עודכנו`);
			} else {
				toast.info("לא נקלטו פריטים חדשים");
			}
			if (data?.imported || data?.skipped) onImported();
		} catch (error) {
			toast.error(error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
		} finally {
			setSending(false);
		}
	}

	return (
				<div className="w-full flex flex-col gap-8">
					<div className="flex flex-col gap-2 pl-10">
						<BackLink onBack={onBack} />
						<h1 className="text-ml font-semibold text-dark">ייבוא נתונים מהאפליקציה</h1>
						<p className="text-base text-lightGray">
							העלו את קובץ הייצוא החודשי של האפליקציה (JSON) עם המשימות והפניות שנסגרו והתכנים שנמחקו. פריטים שכבר
							קיימים בארכיון לא ייקלטו פעמיים; משימה או פנייה שהגיעה שוב מתעדכנת במקום.
						</p>
					</div>

					<input ref={inputRef} type="file" accept=".json,application/json" className="hidden" onChange={pickFile} />
					<button
						type="button"
						onClick={() => inputRef.current?.click()}
						className={clsx(
							"w-full flex flex-col items-center justify-center gap-3 py-10 rounded-2xl border-2 border-dashed transition-colors duration-300 outline-none focus-visible:outline-lightBlue",
							file ? "border-blue bg-primarySoft" : "border-line hover:border-blue hover:bg-settingsBg"
						)}
					>
						{file ? (
							<>
								<FileJson className="w-12 h-12 text-blue" />
								<span className="text-m font-medium text-dark">{file.name}</span>
								<span className="text-[1rem] text-lightGray">לחצו כדי לבחור קובץ אחר</span>
							</>
						) : (
							<>
								<Upload className="w-12 h-12 text-blue" />
								<span className="text-m font-medium text-dark">בחירת קובץ ייצוא</span>
								<span className="text-[1rem] text-lightGray">קובץ JSON מהאפליקציה</span>
							</>
						)}
					</button>

					{result && (
						<div className="flex flex-col gap-3 bg-settingsBg bg-opacity-45 rounded-xl p-5">
							<div className="flex items-center gap-2 text-m font-medium text-dark">
								<CheckCircle2 className="w-7 h-7 text-green" /> הייבוא הסתיים
							</div>
							<div className="grid grid-cols-3 gap-4 text-base">
								<div>
									<div className="text-[1rem] text-lightGray">נקלטו</div>
									<div className="text-ml font-semibold text-green">{result.imported ?? 0}</div>
								</div>
								<div>
									<div className="text-[1rem] text-lightGray">קיימים / עודכנו</div>
									<div className="text-ml font-semibold text-lightGray">{result.skipped ?? 0}</div>
								</div>
								<div>
									<div className="text-[1rem] text-lightGray">שורות עם שגיאה</div>
									<div className={clsx("text-ml font-semibold", result.errors?.length ? "text-red" : "text-lightGray")}>
										{result.errors?.length ?? 0}
									</div>
								</div>
							</div>
							{result.errors?.length > 0 && (
								<ul className="text-[1rem] text-red flex flex-col gap-1 max-h-[140px] overflow-y-auto">
									{result.errors.map((e, i) => (
										<li key={i}>
											שורה <span dir="ltr">{e.row}</span>: {e.message}
										</li>
									))}
								</ul>
							)}
							{result.files?.length > 0 && (
								<ul className="text-[1rem] flex flex-col gap-1">
									{result.files.map((f, i) => (
										<li key={i} className="flex flex-wrap items-center gap-x-2 gap-y-1">
											<span dir="ltr" className="text-dark truncate max-w-full">
												{baseName(f.file)}
											</span>
											{f.kind && (
												<span className="text-[0.75rem] font-medium leading-none px-2 py-1 rounded-full bg-primarySoft text-blue">
													{KIND_LABEL[f.kind] ?? f.kind}
												</span>
											)}
											<span className="text-lightGray">
												נוצרו {f.created ?? 0} · עודכנו {f.updated ?? 0}
												{f.failed ? ` · נכשלו ${f.failed}` : ""}
											</span>
										</li>
									))}
								</ul>
							)}
							<SummaryTable
								title={`פניות שנטענו (${result.tickets?.length ?? 0})`}
								head={["מספר", "פונה", "סטטוס", "נסגרה", "הודעות", "קבצים"]}
								rows={(result.tickets ?? []).map((t) => [
									t.serial_number,
									t.user,
									t.status,
									formatDate(t.closed_at, false),
									t.notes ?? 0,
									t.files ?? 0,
								])}
							/>
							<SummaryTable
								title={`משימות שנטענו (${result.tasks?.length ?? 0})`}
								head={["כותרת", "נפתחה ע״י", "סטטוס", "נסגרה", "הודעות", "קבצים"]}
								rows={(result.tasks ?? []).map((t) => [
									t.title,
									t.creator,
									t.status,
									formatDate(t.closed_at, false),
									t.notes ?? 0,
									t.files ?? 0,
								])}
							/>
						</div>
					)}

					<div className="flex gap-2 justify-end">
						<Button
							className="text-dark border border-line bg-white text-base font-medium px-5"
							onClick={closePopup}
						>
							{result ? "סגור" : "ביטול"}
						</Button>
						<Button
							className="text-white bg-blue text-base font-medium gap-2 px-5"
							disabled={!file || sending}
							onClick={upload}
						>
							<Upload className="w-5 h-5" />
							{sending ? "מייבא..." : "ייבוא"}
						</Button>
					</div>
				</div>
	);
}

function BackLink({ onBack }) {
	return (
		<button
			type="button"
			onClick={onBack}
			className="w-fit flex items-center gap-1 text-sm font-medium text-blue hover:underline outline-none focus-visible:ring-2 focus-visible:ring-blue rounded"
		>
			<ArrowRight className="w-4 h-4" aria-hidden="true" />
			חזרה לבחירת סוג הייבוא
		</button>
	);
}

/* ---------- chat files (images, documents, voice recordings) ---------- */

const FILE_ACCEPT =
	".zip,.jpg,.jpeg,.png,.gif,.webp,.heic,.bmp,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.mp4,.mov,.mp3,.m4a," +
	".aac,.adts,.wav,.ogg,.oga,.ogv,.opus,.webm,.weba,.mkv,.mka,.caf,.aif,.aiff,.3gp,.3gpp,.3g2,.amr,.flac,.qt";
const BATCH_SIZE = 10; // files per request, so large months upload in parts

const formatSize = (bytes) => {
	if (!bytes) return "0 KB";
	if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
	return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

function FilesImport({ closePopup, onImported, onBack }) {
	const inputRef = useRef(null);
	const [files, setFiles] = useState([]);
	const [progress, setProgress] = useState(null); // { done, total }
	const [result, setResult] = useState(null);
	const sending = Boolean(progress);

	function addFiles(list) {
		const picked = [...(list ?? [])];
		if (!picked.length) return;
		setResult(null);
		setFiles((prev) => {
			const names = new Set(prev.map((f) => f.name));
			return [...prev, ...picked.filter((f) => !names.has(f.name))];
		});
	}

	async function upload() {
		if (!files.length) return;
		const total = { imported: 0, skipped: 0, errors: [] };
		// ZIP archives go one per request; other files in batches
		const zips = files.filter((f) => /\.zip$/i.test(f.name)).map((f) => [f]);
		const singles = files.filter((f) => !/\.zip$/i.test(f.name));
		const batches = [...zips];
		for (let i = 0; i < singles.length; i += BATCH_SIZE) batches.push(singles.slice(i, i + BATCH_SIZE));

		let done = 0;
		setProgress({ done, total: files.length });
		for (const batch of batches) {
			const formData = new FormData();
			batch.forEach((file) => formData.append("files[]", file));
			try {
				const response = await axios.post("/archive/files", formData);
				const data = response?.data?.data ?? {};
				total.imported += data.imported ?? 0;
				total.skipped += data.skipped ?? 0;
				total.errors.push(...(data.errors ?? []));
			} catch (error) {
				const message = error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE;
				batch.forEach((file) => total.errors.push({ file: file.name, message }));
			}
			done += batch.length;
			setProgress({ done, total: files.length });
		}
		setProgress(null);
		setResult(total);
		setFiles([]);
		if (total.imported) {
			toast.success(`${total.imported} קבצים נקלטו בארכיון`);
			onImported();
		} else if (!total.errors.length) {
			toast.info("לא נקלטו קבצים חדשים");
		}
	}

	const totalSize = files.reduce((sum, f) => sum + f.size, 0);

	return (
		<div className="w-full flex flex-col gap-6">
			<div className="flex flex-col gap-2 pl-10">
				<BackLink onBack={onBack} />
				<h1 className="text-ml font-semibold text-dark">ייבוא קבצים מהאפליקציה</h1>
				<p className="text-base text-lightGray">
					תמונות, קבצים והקלטות קוליות שנשלחו בצ׳אט של המשימות והפניות. אפשר לבחור קבצים בודדים או קובץ ZIP. הקבצים
					משויכים להודעות לפי שם הקובץ, ולכן אפשר לייבא אותם לפני או אחרי ייבוא הנתונים. קבצים שכבר קיימים בארכיון לא
					ייקלטו פעמיים.
				</p>
			</div>

			<input
				ref={inputRef}
				type="file"
				multiple
				accept={FILE_ACCEPT}
				className="hidden"
				onChange={(event) => {
					addFiles(event.target.files);
					event.target.value = "";
				}}
			/>
			<button
				type="button"
				disabled={sending}
				onClick={() => inputRef.current?.click()}
				onDragOver={(event) => event.preventDefault()}
				onDrop={(event) => {
					event.preventDefault();
					addFiles(event.dataTransfer?.files);
				}}
				className={clsx(
					"w-full flex flex-col items-center justify-center gap-3 py-8 rounded-2xl border-2 border-dashed transition-colors duration-300 outline-none focus-visible:outline-lightBlue disabled:opacity-60",
					files.length ? "border-blue bg-primarySoft" : "border-line hover:border-blue hover:bg-settingsBg"
				)}
			>
				<Files className="w-12 h-12 text-blue" aria-hidden="true" />
				<span className="text-m font-medium text-dark">בחירת קבצים או גרירה לכאן</span>
				<span className="text-[1rem] text-lightGray">תמונות, מסמכים, הקלטות או ZIP</span>
			</button>

			{files.length > 0 && (
				<div className="flex flex-col gap-2">
					<div className="flex items-center justify-between text-sm text-lightGray">
						<span>
							{files.length} קבצים נבחרו · {formatSize(totalSize)}
						</span>
						{!sending && (
							<button type="button" onClick={() => setFiles([])} className="text-blue font-medium hover:underline">
								ניקוי הבחירה
							</button>
						)}
					</div>
					<ul className="flex flex-col gap-1 max-h-[180px] overflow-y-auto scrollbar border border-line rounded-xl p-2">
						{files.map((file) => (
							<li key={file.name} className="flex items-center justify-between gap-3 text-sm py-1 px-2 rounded-lg hover:bg-settingsBg">
								<span className="truncate text-dark" dir="ltr">
									{file.name}
								</span>
								<span className="flex items-center gap-3 shrink-0 text-lightGray">
									{formatSize(file.size)}
									{!sending && (
										<button
											type="button"
											onClick={() => setFiles((prev) => prev.filter((f) => f.name !== file.name))}
											aria-label={`הסרת ${file.name}`}
											className="text-lightGray hover:text-red"
										>
											✕
										</button>
									)}
								</span>
							</li>
						))}
					</ul>
				</div>
			)}

			{progress && (
				<div className="flex flex-col gap-2" aria-live="polite">
					<div className="flex justify-between text-sm text-dark">
						<span>מעלה קבצים...</span>
						<span dir="ltr">
							{progress.done} / {progress.total}
						</span>
					</div>
					<div className="h-2 rounded-full bg-canvas overflow-hidden">
						<div
							className="h-full bg-blue rounded-full transition-all duration-300"
							style={{ width: `${Math.round((progress.done / Math.max(progress.total, 1)) * 100)}%` }}
						/>
					</div>
				</div>
			)}

			{result && (
				<div className="flex flex-col gap-3 bg-settingsBg border border-line rounded-2xl p-5">
					<div className="flex items-center gap-2 text-m font-medium text-dark">
						<CheckCircle2 className="w-7 h-7 text-green" /> ייבוא הקבצים הסתיים
					</div>
					<div className="grid grid-cols-3 gap-4 text-base">
						<div>
							<div className="text-[1rem] text-lightGray">נקלטו</div>
							<div className="text-ml font-semibold text-green">{result.imported}</div>
						</div>
						<div>
							<div className="text-[1rem] text-lightGray">קיימים כבר בארכיון</div>
							<div className="text-ml font-semibold text-lightGray">{result.skipped}</div>
						</div>
						<div>
							<div className="text-[1rem] text-lightGray">קבצים עם שגיאה</div>
							<div className={clsx("text-ml font-semibold", result.errors.length ? "text-red" : "text-lightGray")}>
								{result.errors.length}
							</div>
						</div>
					</div>
					{result.errors.length > 0 && (
						<ul className="text-[1rem] text-red flex flex-col gap-1 max-h-[140px] overflow-y-auto">
							{result.errors.map((e, i) => (
								<li key={i}>
									<span dir="ltr">{e.file}</span>: {e.message}
								</li>
							))}
						</ul>
					)}
				</div>
			)}

			<div className="flex gap-2 justify-end">
				<Button
					className="text-dark border border-line bg-white text-base font-medium px-5"
					disabled={sending}
					onClick={closePopup}
				>
					{result ? "סגור" : "ביטול"}
				</Button>
				<Button className="text-white bg-blue text-base font-medium gap-2 px-5" disabled={!files.length || sending} onClick={upload}>
					<Upload className="w-5 h-5" />
					{sending ? "מייבא..." : "ייבוא קבצים"}
				</Button>
			</div>
		</div>
	);
}

/* ---------- the popup: choose what to import ---------- */

function ChoiceCard({ icon: Icon, title, text, onClick }) {
	return (
		<button
			type="button"
			onClick={onClick}
			className="group flex-1 flex flex-col items-start gap-4 p-6 rounded-2xl border border-line bg-white text-right transition duration-200 hover:border-blue hover:shadow-card outline-none focus-visible:ring-2 focus-visible:ring-blue"
		>
			<span className="w-12 h-12 rounded-xl bg-primarySoft text-blue flex items-center justify-center transition-colors group-hover:bg-blue group-hover:text-white">
				<Icon className="w-6 h-6" aria-hidden="true" />
			</span>
			<span className="flex flex-col gap-1">
				<span className="text-m font-semibold text-dark">{title}</span>
				<span className="text-sm text-lightGray leading-relaxed">{text}</span>
			</span>
		</button>
	);
}

/* Monthly import from the app in two parts: data (JSON) and files (chat images / documents) */
export default function ArchiveImport({ closePopup, onImported }) {
	const [mode, setMode] = useState(null); // null | "data" | "files"

	return (
		<FocusTrap
			dependencies={[mode]}
			className="w-full h-full absolute inset-0 flex justify-center items-center bg-[#0F172A66] backdrop-blur-sm z-40"
		>
			<div className="relative bg-white w-3/4 max-w-[860px] h-fit max-h-full overflow-y-auto rounded-3xl shadow-popup flex py-8 ~px-4/8 border border-line">
				<Close action={closePopup} />
				{mode === "data" && <DataImport closePopup={closePopup} onImported={onImported} onBack={() => setMode(null)} />}
				{mode === "files" && <FilesImport closePopup={closePopup} onImported={onImported} onBack={() => setMode(null)} />}
				{!mode && (
					<div className="w-full flex flex-col gap-8">
						<div className="flex flex-col gap-2 pl-10">
							<h1 className="text-ml font-semibold text-dark">ייבוא מהאפליקציה</h1>
							<p className="text-base text-lightGray">בחרו מה לייבא. אפשר לייבא כל חלק בנפרד ובכל סדר.</p>
						</div>
						<div className="flex flex-col settingsMenuNormal:flex-row gap-4">
							<ChoiceCard
								icon={FileJson}
								title="ייבוא נתונים"
								text="קובץ JSON עם המשימות והפניות שנסגרו והתכנים שנמחקו, כולל הצ׳אט של כל משימה ופנייה וההיסטוריה של המשימות."
								onClick={() => setMode("data")}
							/>
							<ChoiceCard
								icon={Files}
								title="ייבוא קבצים"
								text="תמונות, קבצים והקלטות קוליות שנשלחו בצ׳אט של המשימות והפניות, כקבצים בודדים או כקובץ ZIP."
								onClick={() => setMode("files")}
							/>
						</div>
					</div>
				)}
			</div>
		</FocusTrap>
	);
}
