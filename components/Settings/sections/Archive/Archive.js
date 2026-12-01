import clsx from "clsx";
import { RefreshCw, Upload } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import axios from "@app/lib/axios";
import Button from "@components/ui/Button";
import Search from "@components/ui/Search";
import SectionNotFound from "@components/ui/SectionNotFound";
import { DEFAULT_ERROR_MESSAGE } from "@utils/data";
import "@styles/loader.css";
import ArchiveItem from "./ArchiveItem";
import ArchiveDetails from "./ArchiveDetails";
import ArchiveImport from "./ArchiveImport";
import ArchivePagination from "./ArchivePagination";
import { ARCHIVE_TYPES } from "./archiveConfig";

const REASON_FILTERS = [
	{ id: "", label: "כל הפעולות" },
	{ id: "deleted", label: "נמחקו" },
	{ id: "closed", label: "נסגרו" },
];
const PER_PAGE = 20;

function FilterButton({ active, onClick, children }) {
	return (
		<button
			type="button"
			onClick={onClick}
			className={clsx(
				"py-1.5 px-3.5 rounded-full text-sm font-medium whitespace-nowrap border transition-colors duration-200 outline-none focus-visible:outline-lightBlue",
				active ? "bg-dark text-white border-dark" : "bg-white text-lightGray border-line hover:text-dark hover:border-gray"
			)}
		>
			{children}
		</button>
	);
}

/* tasksOnly: archive viewers (not admins) see the tasks archive only, without the import */
export default function Archive({ closePopup, tasksOnly = false }) {
	const [items, setItems] = useState([]);
	const [counts, setCounts] = useState({});
	const [meta, setMeta] = useState({ current_page: 1, last_page: 1, total: 0 });
	const [loading, setLoading] = useState(true);

	const [query, setQuery] = useState("");
	const [debouncedQuery, setDebouncedQuery] = useState("");
	const [type, setType] = useState(tasksOnly ? "task" : "");
	const [reason, setReason] = useState("");

	const [details, setDetails] = useState(null);
	const [importOpen, setImportOpen] = useState(false);
	const requestId = useRef(0);

	useEffect(() => {
		const timer = setTimeout(() => setDebouncedQuery(query.trim()), 350);
		return () => clearTimeout(timer);
	}, [query]);

	/* while a popup is open, the settings section itself should not scroll (same as other sections) */
	useEffect(() => {
		const section = document.getElementById("settings-section");
		section?.classList.toggle("overflow-y-auto", !details && !importOpen);
	}, [details, importOpen]);

	const fetchItems = useCallback(
		async (page = 1) => {
			const id = ++requestId.current;
			setLoading(true);
			try {
				const response = await axios.get("/archive", {
					params: {
						type: type || undefined,
						reason: reason || undefined,
						q: debouncedQuery || undefined,
						page,
						per_page: PER_PAGE,
					},
				});
				if (id !== requestId.current) return;
				const data = response?.data?.data ?? [];
				setItems(data);
				setMeta(response?.data?.meta ?? { current_page: 1, last_page: 1, total: data.length });
				setCounts(response?.data?.counts ?? {});
			} catch (error) {
				toast.error(error?.response?.data?.message ?? DEFAULT_ERROR_MESSAGE);
			} finally {
				if (id === requestId.current) {
					setLoading(false);
				}
			}
		},
		[type, reason, debouncedQuery]
	);

	useEffect(() => {
		fetchItems(1);
	}, [fetchItems]);

	/* a page of 20 records; the list starts from its top */
	const listTopRef = useRef(null);
	async function goToPage(page) {
		await fetchItems(page);
		const section = document.getElementById("settings-section");
		const top = listTopRef.current;
		if (section && top) {
			section.scrollTo({ top: Math.max(0, top.offsetTop - 24), behavior: "smooth" });
		}
	}

	const totalArchived = Object.values(counts).reduce((sum, n) => sum + Number(n || 0), 0);
	const visibleTypes = ARCHIVE_TYPES.filter((t) => Number(counts[t.id] || 0) > 0 || t.id === type);

	const isTasksView = tasksOnly || type === "task";
	const hasFilters = Boolean(debouncedQuery || reason || (!isTasksView && type));
	const emptyText = hasFilters
		? "לא נמצאו פריטים התואמים לסינון"
		: isTasksView
			? "אין היסטוריית משימות להצגה"
			: "הארכיון ריק";

	return (
		<>
			{details && (
				<ArchiveDetails
					item={details}
					closePopup={() => setDetails(null)}
				/>
			)}
			{importOpen && (
				<ArchiveImport closePopup={() => setImportOpen(false)} onImported={() => fetchItems(1)} />
			)}
			<div className="flex-1 flex flex-col justify-between gap-5 last:pb-3">
				<div className="h-full flex flex-col gap-6">
					<p className="text-base text-lightGray -mt-3">
						{tasksOnly
							? "תיעוד של משימות שנסגרו או נמחקו באפליקציה, כולל הצ׳אט וההיסטוריה של כל משימה."
							: "תיעוד של משימות ופניות שנסגרו ותכנים שנמחקו באפליקציה ובפורטל. נתוני האפליקציה נקלטים אחת לחודש בייבוא ידני."}
					</p>

					<div className="flex gap-2">
						<Search id="archive-search" query={query} setQuery={setQuery} />
						{!tasksOnly && (
						<Button
							onClick={() => setImportOpen(true)}
							title="ייבוא נתונים מהאפליקציה"
							className="text-white bg-blue gap-2 text-base font-medium"
						>
							<Upload className="w-5 h-5" />
							<span className="hidden settingsMenuNormal:block">ייבוא מהאפליקציה</span>
						</Button>
						)}
						<Button
							onClick={() => fetchItems(1)}
							title="רענון"
							className="text-blue border-[1.5px] border-blue bg-white gap-2 text-base font-medium"
						>
							<RefreshCw className="w-5 h-5" />
							<span className="hidden settingsMenuNormal:block">רענון</span>
						</Button>
					</div>

					<div className="flex flex-col gap-3">
						{!tasksOnly && (
						<div className="flex gap-2 flex-wrap">
							<FilterButton active={!type} onClick={() => setType("")}>
								הכל{totalArchived ? ` (${totalArchived})` : ""}
							</FilterButton>
							{visibleTypes.map((t) => (
								<FilterButton key={t.id} active={type === t.id} onClick={() => setType(t.id)}>
									{t.label}
									{counts[t.id] ? ` (${counts[t.id]})` : ""}
								</FilterButton>
							))}
						</div>
						)}
						<div className="flex gap-6 flex-wrap items-center">
							<div className="flex gap-1 bg-canvas rounded-xl p-1">
								{REASON_FILTERS.map((r) => (
									<button
										key={r.id || "all"}
										type="button"
										onClick={() => setReason(r.id)}
										className={clsx(
											"py-1.5 px-4 rounded-lg text-sm font-medium outline-none focus-visible:outline-lightBlue transition-colors duration-200",
											reason === r.id ? "bg-white text-dark shadow-card" : "text-lightGray hover:text-dark"
										)}
									>
										{r.label}
									</button>
								))}
							</div>
						</div>
					</div>

					<div ref={listTopRef} className="-mb-3" />
					{loading && !items.length ? (
						<div className="h-full min-h-[30vh] flex items-center justify-center">
							<div className="loader" />
						</div>
					) : items.length ? (
						<div className={clsx("flex flex-col gap-2 screen24:gap-3 transition-opacity", loading && "opacity-50")}>
							{items.map((item) => (
								<div key={item.uuid}>
									<ArchiveItem item={item} onView={setDetails} />
								</div>
							))}
						</div>
					) : (
						<div className="h-full flex items-center justify-center">
							<SectionNotFound
								text={emptyText}
								image="/assets/images/notFound.svg"
							/>
						</div>
					)}

					{items.length > 0 && (
						<ArchivePagination meta={meta} perPage={PER_PAGE} disabled={loading} onChange={goToPage} />
					)}
				</div>

			</div>
		</>
	);
}
