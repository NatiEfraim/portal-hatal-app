import { Plus } from "lucide-react";
import Icon from "./Icon";

export default function Icons({ data, limit, handleDelete, handleAdd }) {
	return (
		<div className="flex justify-end gap-4" dir="ltr">
			{data?.map((icon) => (
				<Icon key={icon?.id} icon={icon} handleDelete={handleDelete} />
			))}
			{data?.length !== limit && (
				<div className="w-[6.25rem] aspect-square flex items-center justify-center  ">
					<label
						htmlFor="icon"
						className="bg-blue rounded-full cursor-pointer w-14 aspect-square flex items-center justify-center hover:brightness-90 "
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
	);
}
