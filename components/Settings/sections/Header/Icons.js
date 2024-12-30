import { Plus } from "lucide-react";
import Icon from "./Icon";

export default function Icons({ data, limit, handleDelete }) {
	console.log("data", data);

	return (
		<div className="flex justify-end gap-4" dir="ltr">
			{data?.map((icon) => (
				<Icon
					key={icon?.uuid}
					image={icon?.image}
					uuid={icon?.uuid}
					handleDelete={handleDelete}
				/>
			))}
			{data.length !== limit && (
				<div className="w-[6.25rem] aspect-square flex items-center justify-center">
					<label htmlFor="icon">
						<Plus />
						<input id="icon" name="icon" />
					</label>
				</div>
			)}
		</div>
	);
}
