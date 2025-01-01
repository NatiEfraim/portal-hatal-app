import { X } from "lucide-react";
import Image from "next/image";
import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";
export default function Icon({ icon, handleDelete }) {
	const {
		attributes,
		isDragging,
		listeners,
		setNodeRef,
		setActivatorNodeRef,
		transform,
		transition,
	} = useSortable({ id: icon?.id });

	const style = {
		opacity: isDragging ? 0.3 : undefined,
		transform: CSS.Translate.toString(transform),
		transition,
	};
	return (
		<div
			className="relative bg-[#F0F6FE] rounded-lg  w-[6.25rem] aspect-square flex items-center justify-center"
			ref={setNodeRef}
			style={style}
		>
			<button
				className="rounded-full p-1 bg-white absolute top-0 right-0 translate-x-1/4 -translate-y-1/4"
				type="button"
				onClick={() => {
					handleDelete(icon?.id);
				}}
			>
				<X className="bg-red rounded-full text-white p-1" />
			</button>
			<div
				className=" bg-[#F0F6FE] rounded-lg  w-[6.25rem] aspect-square flex items-center justify-center"
				{...listeners}
				{...attributes}
				ref={setActivatorNodeRef}
			>
				<Image
					width={50}
					height={50}
					alt="icon"
					src={icon?.image instanceof File ? icon?.preview : icon?.image}
					className="w-auto h-auto max-w-[50px] max-h-[50px]"
					draggable={false}
				/>
			</div>
		</div>
	);
}
