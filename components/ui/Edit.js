import { Check, SquarePen } from "lucide-react";
import Button from "./Button";

export default function Edit({ uuid, edit, toggleEdit, tabIndex, isDisabled }) {
	return (
		<>
			{edit ? (
				<Button
					type="button"
					tabIndex={tabIndex}
					className="group  hover:bg-green transition-colors ease-in-out duration-300 !p-2 settingsMenuNormal:!p-3 !rounded-full w-fit bg-lightGreen"
					title="Edit Button"
					disabled={isDisabled}
					onClick={() => toggleEdit(uuid)}
				>
					<Check className="text-green w-8 h-8 group-hover:text-white transition-colors ease-in-out duration-300 " />
				</Button>
			) : (
				<Button
					type="button"
					tabIndex={tabIndex}
					className="group  hover:bg-blue  transition-colors ease-in-out duration-300 !p-3 !rounded-full w-fit bg-[#E6F1FD]"
					title="Edit Button"
					disabled={isDisabled}
					onClick={() => toggleEdit(uuid)}
				>
					<SquarePen className="text-blue w-6 h-6 settingsMenuNormal:w-8 settingsMenuNormal:h-8 group-hover:text-white transition-colors ease-in-out duration-300 " />
				</Button>
			)}
		</>
	);
}
