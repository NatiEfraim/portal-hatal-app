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
	restrictToVerticalAxis,
} from "@dnd-kit/modifiers";

import { useMemo, useState } from "react";

import Delete from "@components/ui/Delete";
import SortableCard from "./SortableCard";
import Edit from "@components/ui/Edit";
import { toast } from "react-toastify";
import SectionNotFound from "@components/ui/SectionNotFound";

export default function SortableWebsites({
	isDisabled,
	checkWebsiteUnique,
	edit,
	setEdit,
	data = [],
	setData,
	handleImageAdd,
	handleImageDelete,
	handleDelete,
}) {
	const [active, setActive] = useState(null);
	console.log("data", data);

	function handleDragEnd(event) {
		const { active, over } = event;

		if (over && active?.id !== over?.id) {
			setData((websites) => {
				const oldIndex = websites.findIndex(
					(website) => website.uuid === active.id
				);
				const newIndex = websites.findIndex(
					(website) => website.uuid === over.id
				);

				const reorderedWebsites = arrayMove(websites, oldIndex, newIndex);
				return reorderedWebsites.map((website, index) => ({
					...website,
					position: index,
				}));
			});
		}
		setActive(null);
	}
	const activeItem = useMemo(
		() => data?.find((website) => website?.uuid === active),
		[active, data]
	);
	function handleChange(event, uuid) {
		const { name, value } = event.target;
		const normalizedValue = value.replace(/\s+/g, " ");
		setData((prevData) =>
			prevData.map((website) =>
				website.uuid === uuid
					? { ...website, [name]: normalizedValue }
					: website
			)
		);
	}
	function toggleEdit(uuid) {
		const website = data?.find((item) => item?.uuid === uuid);
		const isUnique = checkWebsiteUnique(uuid);
		if (edit?.includes(uuid)) {
			const hasEmptyFields = Object.entries(website).some(
				([key, value]) => key !== "position" && !value
			);

			if (hasEmptyFields) {
				toast.error("שדות לא יכולים להיות רקים", { toastId: "hasEmptyFields" });
				return;
			}

			if (!isUnique?.isValid) {
				isUnique?.error.forEach((error, index) =>
					toast.error(error, { toastId: `error-${index}` })
				);
				return;
			}
			setData((prevData) =>
				prevData.map((website) =>
					website.uuid === uuid
						? {
								...website,
								name: website.name?.trim(),
								link: website.link?.trim(),
								description: website.description?.trim(),
						  }
						: website
				)
			);
		}

		setEdit((prevEdit) =>
			prevEdit.includes(uuid)
				? prevEdit.filter((id) => id !== uuid)
				: [...prevEdit, uuid]
		);
	}

	return (
		<div
			className="relative flex flex-col gap-2 outline-none  overflow-y-auto overscroll-contain h-[56vh]  screen24:h-[60vh] screen27:h-[55vh]  scrollbar pr-2 scroll-smooth"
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
					items={data?.map((item) => item?.uuid)}
					strategy={verticalListSortingStrategy}
				>
					{data?.length ? (
						data?.map((website) => {
							const editMode = edit?.includes(website?.uuid);
							return (
								<div
									key={website?.uuid}
									dir="rtl"
									className="flex  items-center ~gap-2/6 last:z-10  "
								>
									<SortableCard
										data={website}
										edit={editMode}
										handleAdd={handleImageAdd}
										handleDelete={handleImageDelete}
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
										/>
										<Edit
											edit={editMode}
											toggleEdit={toggleEdit}
											uuid={website?.uuid}
											tabIndex={-1}
										/>
									</div>
								</div>
							);
						})
					) : (
						<SectionNotFound
							width="w-1/2"
							text={"לא נמצאו אתרים"}
							image={"/assets/images/websitesNotFound.svg"}
						/>
					)}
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
						<SortableCard data={activeItem} display={true} />
					) : null}
				</DragOverlay>
			</DndContext>
		</div>
	);
}
