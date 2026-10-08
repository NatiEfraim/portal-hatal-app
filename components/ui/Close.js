import { X } from "lucide-react";

export default function Close({ action }) {
	return (
		<button
			title="close button"
			onClick={action}
			className="focus-visible:outline-2 absolute left-5 top-5 p-1.5 rounded-full text-lightGray hover:text-dark hover:bg-canvas transition-colors duration-200 focus-visible:outline-lightBlue z-10"
		>
			<X className="w-6 h-6 outline-none" />
		</button>
	);
}
