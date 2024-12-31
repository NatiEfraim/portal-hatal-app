import React from "react";
import Delete from "../../../ui/Delete";

export default function Item({ data, handleDelete, isDisabled }) {
	const initialCharacter = data?.full_name?.split(" ")[0]?.[0];
	return (
		<div className="w-full  flex justify-between items-center admins-item-clamp h-14 py-4  ">
			<div className="flex gap-[10px] items-center  ">
				<div className="bg-blue rounded-full min-w-8 min-h-8 settingsMenuNormal:flex items-center justify-center text-white ml-2 hidden text-sm ">
					{initialCharacter}
				</div>
				<span className="text-dark border-l border-[#D4D4D45E] border-opacity-40 pl-[10px] whitespace-nowrap ~text-[1.25rem]/[1.5rem] ">
					{data?.full_name}
				</span>

				<span className="text-blue   border-opacity-40 pl-[10px]  ~text-[1.25rem]/[1.5rem] ">
					{data?.personal_number}
				</span>
			</div>

			<Delete
				tabIndex={-1}
				isDisabled={isDisabled}
				handleDelete={handleDelete}
				uuid={data?.uuid}
				buttonClassName="!p-1 !rounded-full shrink-0  "
				iconClassName="w-6 h-6"
			/>
		</div>
	);
}
