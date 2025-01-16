import Button from "@components/ui/Button";
import clsx from "clsx";
import { ArrowLeftRight, Trash2 } from "lucide-react";

export default function ImageButtons({
	uuid,
	fileInputRef,
	textMode,
	fileId,
	handleAdd,
	handleDelete,
	isDisabled,
	tabIndex,
}) {
	return (
		<div className="flex gap-2 ">
			<label
				htmlFor={fileId}
				tabIndex={tabIndex}
				className={clsx(
					"relative group flex items-center justify-center text-center py-2 px-4 font-main rounded-lg disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-lightBlue outline-offset-1 outline-none gap-2 text-white bg-blue text-base font-medium  ",
					{
						"!p-2": textMode === "partial",
					},
					{ "!p-2": textMode === "none" }
				)}
			>
				<ArrowLeftRight className="w-6 h-6 shrink-0" />
				<span
					className={clsx(
						"settingsMenuShort:hidden",
						{
							" !hidden settingsMenuSmall:!block settingsMenuShort:!block":
								textMode === "partial",
						},
						{ "!hidden": textMode === "none" }
					)}
				>
					החלפה
				</span>
				<span
					className={clsx(
						"hidden settingsMenuShort:block",
						{ "settingsMenuShort:!hidden": textMode === "partial" },
						{ "!hidden": textMode === "none" }
					)}
				>
					החלפת תמונה
				</span>
				<span className="absolute w-full h-full top-0 left-0 bg-black opacity-0 z-10  transition-opacity duration-300 group-hover:opacity-10 " />
				<input
					ref={fileInputRef}
					type="file"
					id={fileId}
					onChange={(e) => handleAdd(e, uuid)}
					accept="image/jpeg, image/png, image/jpg"
					className="hidden"
				/>
			</label>
			<Button
				onClick={() => handleDelete(uuid)}
				disabled={isDisabled}
				tabIndex={isDisabled ? -1 : tabIndex}
				title="Delete Image"
				className={clsx(
					"gap-2 bg-[#FFF0F0] disabled:opacity-60 text-red text-base font-medium hover:bg-red hover:text-white transition-colors duration-500 ease",
					{ "!p-2": textMode === "partial" },
					{ "!p-2": textMode === "none" }
				)}
			>
				<Trash2 className="w-6 h-6 shrink-0" />
				<span
					className={clsx(
						"settingsMenuShort:hidden",
						{
							"!hidden settingsMenuSmall:!block settingsMenuShort:!block":
								textMode === "partial",
						},
						{ "!hidden": textMode === "none" }
					)}
				>
					מחיקה
				</span>
				<span
					className={clsx(
						"hidden settingsMenuShort:block",
						{ "settingsMenuShort:!hidden": textMode === "partial" },
						{ "!hidden": textMode === "none" }
					)}
				>
					מחיקת תמונה
				</span>
			</Button>
		</div>
	);
}
