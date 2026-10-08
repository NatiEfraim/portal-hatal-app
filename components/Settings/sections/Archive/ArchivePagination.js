import clsx from "clsx";
import { ChevronLeft, ChevronRight } from "lucide-react";

/* 1 … 4 5 [6] 7 8 … 63 — always the first and last page, the current one and its neighbours */
function pageList(current, last) {
	if (last <= 7) return Array.from({ length: last }, (_, i) => i + 1);
	const pages = new Set([1, last, current, current - 1, current + 1]);
	if (current <= 4) [2, 3, 4, 5].forEach((p) => pages.add(p));
	if (current >= last - 3) [last - 4, last - 3, last - 2, last - 1].forEach((p) => pages.add(p));
	const sorted = [...pages].filter((p) => p >= 1 && p <= last).sort((a, b) => a - b);
	const out = [];
	sorted.forEach((p, i) => {
		if (i > 0 && p - sorted[i - 1] > 1) out.push(`gap-${p}`);
		out.push(p);
	});
	return out;
}

const formatNumber = (n) => Number(n || 0).toLocaleString("he-IL");

export default function ArchivePagination({ meta, perPage, disabled, onChange }) {
	const current = meta?.current_page ?? 1;
	const last = meta?.last_page ?? 1;
	const total = meta?.total ?? 0;
	const from = total ? (current - 1) * perPage + 1 : 0;
	const to = Math.min(current * perPage, total);

	const arrowClass =
		"h-10 flex items-center gap-1 px-3 rounded-lg text-sm font-medium text-dark transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-blue disabled:opacity-40 disabled:pointer-events-none hover:bg-canvas";

	return (
		<div className="flex flex-col settingsMenuNormal:flex-row items-center justify-between gap-4 pt-5 border-t border-line">
			<p className="text-sm text-lightGray" aria-live="polite">
				מציג{" "}
				<span className="font-semibold text-dark" dir="ltr">
					{formatNumber(from)}–{formatNumber(to)}
				</span>{" "}
				מתוך{" "}
				<span className="font-semibold text-dark">{formatNumber(total)}</span> רשומות
			</p>

			{last > 1 && (
				<nav className="flex items-center gap-1" aria-label="עמודי הארכיון">
					<button
						type="button"
						className={arrowClass}
						disabled={disabled || current === 1}
						onClick={() => onChange(current - 1)}
						aria-label="לעמוד הקודם"
					>
						<ChevronRight className="w-4 h-4" aria-hidden="true" />
						הקודם
					</button>

					<ul className="flex items-center gap-1">
						{pageList(current, last).map((p) =>
							typeof p === "string" ? (
								<li key={p} aria-hidden="true" className="w-8 text-center text-lightGray select-none">
									…
								</li>
							) : (
								<li key={p}>
									<button
										type="button"
										disabled={disabled}
										onClick={() => p !== current && onChange(p)}
										aria-label={`עמוד ${p}`}
										aria-current={p === current ? "page" : undefined}
										className={clsx(
											"min-w-10 h-10 px-2 rounded-lg text-sm tabular-nums transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-blue",
											p === current
												? "bg-blue text-white font-semibold shadow-[0_6px_16px_-6px_rgba(37,99,235,0.7)]"
												: "text-dark hover:bg-canvas"
										)}
									>
										{formatNumber(p)}
									</button>
								</li>
							)
						)}
					</ul>

					<button
						type="button"
						className={arrowClass}
						disabled={disabled || current === last}
						onClick={() => onChange(current + 1)}
						aria-label="לעמוד הבא"
					>
						הבא
						<ChevronLeft className="w-4 h-4" aria-hidden="true" />
					</button>
				</nav>
			)}
		</div>
	);
}
