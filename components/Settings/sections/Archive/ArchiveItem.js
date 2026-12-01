import clsx from "clsx";
import { Eye } from "lucide-react";
import Button from "@components/ui/Button";
import { REASONS, formatDate, performedBy, typeById } from "./archiveConfig";

export default function ArchiveItem({ item, onView }) {
	const type = typeById(item?.type);
	const TypeIcon = type.icon;
	const reason = REASONS[item?.reason] ?? REASONS.deleted;
	const who = performedBy(item);

	return (
		<div
			className="w-full flex items-center gap-4 py-3 px-4 rounded-2xl bg-white border border-line transition duration-200 hover:border-[#BFDBFE] hover:shadow-card"
		>

			<div className="w-10 h-10 shrink-0 rounded-xl bg-primarySoft text-blue flex items-center justify-center">
				<TypeIcon className="w-5 h-5" />
			</div>

			<button
				type="button"
				onClick={() => onView(item)}
				className="flex-1 min-w-0 text-right outline-none focus-visible:outline-lightBlue rounded"
			>
				<div className="flex items-center gap-2 flex-wrap">
					<span className="text-base font-semibold text-dark truncate max-w-full">{item?.title}</span>
					<span className="text-[0.75rem] font-medium leading-none px-2 py-1 rounded-full bg-primarySoft text-blue whitespace-nowrap">
						{type.single}
					</span>
					<span
						className={clsx(
							"text-[0.75rem] font-medium leading-none px-2 py-1 rounded-full whitespace-nowrap",
							item?.reason === "closed" ? "bg-[#7878781A] text-lightGray" : "bg-lightRed text-red"
						)}
					>
						{reason.label}
					</span>
				</div>
				<div className="text-sm text-lightGray mt-1 truncate">
					{who.label} {who.name} · {formatDate(item?.archived_at)}
					{item?.source === "app" ? " · מהאפליקציה" : " · מהפורטל"}
				</div>
			</button>

			<div className="flex items-center gap-1 shrink-0">
				<Button
					type="button"
					title="צפייה בפרטים"
					onClick={() => onView(item)}
					className="!p-2 !rounded-xl hover:bg-primarySoft transition-colors duration-300"
				>
					<Eye className="w-5 h-5 text-blue" />
				</Button>
			</div>
		</div>
	);
}
