import ImageWithFallback from "@components/ui/ImageWithFallback";
import Input from "@components/ui/Input";
import ImageButtons from "../../ImageButtons";
import { useRef } from "react";
import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";
import { GripVertical } from "lucide-react";

export default function SortableCard({
	isDisabled,
	edit,
	data,
	handleChange,
	display,
	handleDelete,
	handleAdd,
}) {
	const fileInputRef = useRef(null);
	const {
		attributes,
		isDragging,
		listeners,
		setNodeRef,
		setActivatorNodeRef,
		transform,
		transition,
	} = useSortable({ id: data?.uuid });

	const style = {
		opacity: isDragging ? 0.3 : undefined,
		transform: CSS.Translate.toString(transform),
		transition,
	};
	return (
		<div
			ref={setNodeRef}
			style={style}
			dir="rtl"
			className="bg-white border border-line shadow-card w-full h-full rounded-2xl ~pl-2/6 pr-6 py-6 flex-1"
		>
			<div className="w-full h-full flex ~gap-2/6">
				<div className="group relative shrink-0 hidden settingsMenuShort:block select-none rounded-lg overflow-hidden">
					<div className="w-[200px] h-[160px] flex items-center justify-center">
						<ImageWithFallback
							alt="card image"
							width={200}
							height={160}
							draggable={false}
							src={data?.image}
							fallBack={
								"/assets/images/placeholders/websites-placeholder-settings.svg"
							}
							className="w-auto h-auto !shrink-0 max-w-[200px] max-h-[160px]  "
						/>
					</div>
					{edit && (
						<div className=" bg-black bg-opacity-40  absolute inset-0 group-hover:opacity-100 opacity-0 flex items-center justify-center transition-opacity duration-500 ease select-none ">
							<ImageButtons
								fileInputRef={fileInputRef}
								textMode="none"
								fileId={`file-${data?.uuid}`}
								uuid={data?.uuid}
								tabIndex={-1}
								handleAdd={handleAdd}
								handleDelete={handleDelete}
								isDisabled={!data?.image}
							/>
						</div>
					)}
				</div>
				<div className="flex-1 flex flex-col gap-2">
					<div className="settingsMenuShort:hidden flex items-center h-[43px] gap-2">
						<h2 className="font-medium text-m">תמונה:</h2>
						{edit && (
							<ImageButtons
								fileInputRef={fileInputRef}
								textMode="partial"
								fileId={`image-${data?.uuid}`}
								uuid={data?.uuid}
								tabIndex={-1}
								handleAdd={handleAdd}
								handleDelete={handleDelete}
								isDisabled={!data?.image}
							/>
						)}
					</div>
					<Input
						type="text"
						id={display ? "displayName" : `name-${data?.uuid}`}
						name="name"
						uuid={data?.uuid}
						readOnly={!edit}
						handleChange={handleChange}
						value={data?.name}
						tabIndex={-1}
						max={30}
						placeholder="שם"
						required={true}
						disabled={display}
						className="text-ml   max-h-12  !border-blue font-bold truncate "
					/>
					<Input
						type="text"
						id={display ? "displayDescription" : `description-${data?.uuid}`}
						name="description"
						uuid={data?.uuid}
						readOnly={!edit}
						handleChange={handleChange}
						value={data?.description}
						tabIndex={-1}
						max={45}
						placeholder="תיאור"
						required={true}
						disabled={display}
						className="text-m max-h-12  !border-blue truncate"
					/>
					<Input
						type="text"
						id={display ? "displayLink" : `link-${data?.uuid}`}
						name="link"
						uuid={data?.uuid}
						handleChange={handleChange}
						tabIndex={-1}
						dir="ltr"
						readOnly={!edit}
						value={data?.link}
						placeholder="קישור"
						required={true}
						disabled={display}
						className="text-m max-h-12   !border-blue truncate"
					/>
				</div>
				{!isDisabled && (
					<div className="h-full flex items-center justify-center">
						<button
							ref={setActivatorNodeRef}
							{...listeners}
							{...attributes}
							title="Drag Handle"
							tabIndex={-1}
						>
							<GripVertical className="w-6 h-6 shrink-0 text-blue" />
						</button>
					</div>
				)}
			</div>
		</div>
	);
}
