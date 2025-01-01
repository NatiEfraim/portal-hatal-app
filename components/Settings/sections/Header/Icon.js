import { X } from "lucide-react";
import Image from "next/image";

export default function Icon({ icon, handleDelete }) {
	return (
		<div className="relative bg-[#F0F6FE] rounded-lg  w-[6.25rem] aspect-square flex items-center justify-center">
			<button
				className="rounded-full p-1 bg-white absolute top-0 right-0 translate-x-1/4 -translate-y-1/4"
				onClick={() => handleDelete(icon?.id)}
			>
				<X className="bg-red rounded-full text-white p-1" />
			</button>
			<Image
				width={50}
				height={50}
				alt="icon"
				src={icon?.image instanceof File ? icon?.preview : icon?.image}
				className="w-auto h-auto max-w-[50px] max-h-[50px]"
				draggable={false}
			/>
		</div>
	);
}
