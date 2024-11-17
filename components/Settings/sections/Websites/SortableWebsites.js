import {
	closestCenter,
	defaultDropAnimationSideEffects,
	DndContext,
	DragOverlay,
} from "@dnd-kit/core";
import {
	arrayMove,
	SortableContext,
	verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import {
	restrictToFirstScrollableAncestor,
	restrictToParentElement,
	restrictToVerticalAxis,
	restrictToWindowEdges,
} from "@dnd-kit/modifiers";

import { useMemo, useState } from "react";

import Delete from "@components/ui/Delete";
import SortableCard from "./SortableCard";
import Edit from "@components/ui/Edit";

export default function SortableWebsites({
	isDisabled,
	data,
	setData,
	handleChange,
	handleImageAdd,
	handleImageDelete,
	handleDelete,
}) {
	const [active, setActive] = useState(null);

	function handleDragEnd(event) {
		const { active, over } = event;
		// console.log({ active, over });
		if (over && active.id !== over?.id) {
			setData((websites) => {
				const oldIndex = websites.findIndex(
					(website) => website.uuid === active.id
				);
				const newIndex = websites.findIndex(
					(website) => website.uuid === over.id
				);
				console.log("oldIndex", oldIndex);
				console.log("newIndex", newIndex);
				const reorderedWebsites = arrayMove(websites, oldIndex, newIndex);
				return reorderedWebsites.map((website, index) => ({
					...website,
					position: index, // Set new index as the positioning
				}));
			});
		}
		setActive(null);
	}
	const activeItem = useMemo(
		() => data.find((website) => website?.uuid === active),
		[active, data]
	);
	return (
		<div
			className="relative flex flex-col gap-2 outline-none  overflow-y-auto h-[56vh]  screen24:h-[60vh] screen27:h-[56vh]  scrollbar pr-2  "
			dir="ltr"
			tabIndex={-1}
		>
			<DndContext
				onDragStart={({ active }) => {
					setActive(active?.id);
				}}
				onDragEnd={handleDragEnd}
				collisionDetection={closestCenter}
				modifiers={[restrictToVerticalAxis]}
			>
				<SortableContext
					items={data.map((item) => item?.uuid)}
					strategy={verticalListSortingStrategy}
				>
					{data?.map((website) => (
						<div
							key={website?.uuid}
							dir="rtl"
							className="flex  items-center gap-6 last:z-10  "
						>
							<SortableCard
								data={website}
								handleChange={handleChange}
								isDisabled={isDisabled}
								display={false}
							/>
							<div className="flex flex-col items-center justify-center gap-8">
								<Delete
									uuid={website?.uuid}
									tabIndex={-1}
									handleDelete={handleDelete}
									buttonClassName="!p-3 !rounded-full w-fit bg-lightRed "
									iconClassName="w-6 h-6 text-red settingsMenuNormal:w-8 settingsMenuNormal:h-8"
								/>
								<Edit
									uuid={website?.uuid}
									tabIndex={-1}
									buttonClassName="!p-3 !rounded-full w-fit bg-lightRed "
									iconClassName="w-6 h-6 text-red settingsMenuNormal:w-8 settingsMenuNormal:h-8"
								/>
							</div>
						</div>
					))}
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
					{activeItem ? (
						<SortableCard
							data={activeItem}
							display={true}
						/>
					) : null}
				</DragOverlay>
			</DndContext>
		</div>
	);
}
