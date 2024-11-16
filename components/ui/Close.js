import { X } from "lucide-react";

export default function Close({ action }) {
	return (
		<button
			title="close button"
			onClick={action}
			className="focus-visible:outline-2 absolute left-5 top-5 !p-0 !rounded-full focus-visible:outline-lightBlue  "
		>
			<X className="w-8 h-8 text-gray  outline-none " />
		</button>
	);
}
