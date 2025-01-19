import { Plus } from "lucide-react";
import Icon from "./Icon";
import {
	closestCenter,
	defaultDropAnimationSideEffects,
	DndContext,
	DragOverlay,
} from "@dnd-kit/core";
import {
	arrayMove,
	horizontalListSortingStrategy,
	SortableContext,
} from "@dnd-kit/sortable";
import {
	restrictToFirstScrollableAncestor,
	restrictToHorizontalAxis,
	restrictToParentElement,
} from "@dnd-kit/modifiers";
import { useMemo, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";

export default function SortableIcons({ data = [], setData, limit }) {
	const [active, setActive] = useState(null);
	function handleDragEnd(event) {
		const { active, over } = event;

		if (over && active?.id !== over?.id) {
			setData((prevData) => {
				const oldIndex = prevData.icons.findIndex(
					(icon) => icon?.id === active?.id
				);
				const newIndex = prevData.icons.findIndex(
					(icon) => icon?.id === over?.id
				);
				const reorderedIcons = arrayMove(prevData.icons, oldIndex, newIndex);

				const updatedIcons = reorderedIcons.map((icon, index) => ({
					...icon,
					position: index + 1, // Position starts at 1
				}));

				return {
					...prevData,
					icons: updatedIcons, // Update the icons array with the new positions
				};
			});
		}
		setActive(null);
	}

	function handleAdd(e) {
		if (data?.icons?.length >= limit) return;

		const file = e.target.files[0];

		const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
		if (file) {
			if (!allowedTypes.includes(file.type)) {
				toast.error("התמונה חייבת להיות מסוג: jpeg, png, jpg.");
				return;
			}

			const previewURL = URL.createObjectURL(file);

			const newIcon = {
				image: file,
				preview: previewURL,
				position: data?.length + 1,
				id: uuidv4(),
			};
			setData((prevData) => ({
				...prevData,
				icons: [...prevData.icons, newIcon], // Append the new icon
			}));
		}
	}

	function handleDelete(id) {
		setData((prevData) => {
			const updatedIcons = prevData?.icons
				?.filter((icon) => {
					if (icon?.id === id && icon?.preview) {
						URL.revokeObjectURL(icon.preview);
					}
					return icon?.id !== id;
				})
				?.map((icon, index) => ({
					...icon,
					position: index + 1,
				}));

			return { ...prevData, icons: updatedIcons };
		});
	}
	const activeItem = useMemo(
		() => data?.find((icon) => icon?.id === active),
		[active, data]
	);

	return (
		<DndContext
			onDragStart={({ active }) => {
				setActive(active?.id);
			}}
			onDragEnd={handleDragEnd}
			collisionDetection={closestCenter}
			modifiers={[restrictToHorizontalAxis, restrictToParentElement]}
		>
			<SortableContext
				items={data?.map((item) => item?.id)}
				strategy={horizontalListSortingStrategy}
			>
				<div className="flex justify-end gap-4" dir="ltr">
					<div className="flex gap-4">
						{data?.map((icon) => (
							<Icon key={icon?.id} icon={icon} handleDelete={handleDelete} />
						))}
					</div>
					{data?.length !== limit && (
						<div className="w-[6.25rem] aspect-square flex items-center justify-center  outline-none ">
							<label
								htmlFor="icon"
								className="bg-blue rounded-full cursor-pointer w-14 aspect-square flex items-center justify-center hover:brightness-90 focus-visible:outline-offset-2 focus-visible:outline-blue focus-visible:outline outline-none"
								tabIndex={0}
								onKeyDown={(e) => {
									if (e.key === "Enter") {
										document.getElementById("icon").click();
									}
								}}
							>
								<Plus className="text-white w-7 h-7" />
								<input
									type="file"
									id="icon"
									name="icon"
									onChange={(e) => handleAdd(e)}
									accept="image/jpeg, image/png, image/jpg"
									className="hidden"
								/>
							</label>
						</div>
					)}
				</div>
			</SortableContext>
			<DragOverlay
				modifiers={[restrictToFirstScrollableAncestor]}
				dropAnimation={{
					sideEffects: defaultDropAnimationSideEffects({
						styles: {
							active: {
								opacity: "0.3",
							},
						},
					}),
				}}
			>
				{activeItem ? <Icon icon={activeItem} display={true} /> : null}
			</DragOverlay>
		</DndContext>
	);
}
