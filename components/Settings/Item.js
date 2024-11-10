import React from "react";
import Delete from "../ui/Delete";

export default function Item({ data, handleDelete, isDisabled }) {
	const initialCharacter = data?.full_name?.split(" ")[0]?.[0];
	return (
		<div className="w-full  flex justify-between items-center admins-item-clamp h-14 py-4 screen24:text-base  text-sm">
			<div className="flex gap-[10px] items-center ">
				<div className="bg-blue rounded-full min-w-8 min-h-8 settingsMenuNormal:flex items-center justify-center text-white ml-2 hidden ">
					{initialCharacter}
				</div>
				<p className="text-dark border-l border-[#D4D4D45E] border-opacity-40 pl-[10px] whitespace-nowrap ">
					{data?.full_name}
				</p>

				<p className="text-blue settingsMenuShort:border-l border-[#D4D4D45E] border-opacity-40 pl-[10px]  ">
					{data?.personal_number}
				</p>

				<p className="text-[#A8A8A8] hidden settingsMenuShort:block">
					{data?.personal_id}
				</p>
			</div>

			<Delete
				tabIndex={-1}
				isDisabled={isDisabled}
				handleDelete={handleDelete}
				uuid={data?.uuid}
				buttonClassName="!p-1"
				iconClassName="w-6 h-6 "
			/>
		</div>
	);
}
