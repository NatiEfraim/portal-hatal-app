import { X } from "lucide-react";
import Image from "next/image";

export default function Icon({ image, uuid }) {
	return (
		<div className="relative">
			<div className=" bg-[#F0F6FE] rounded-lg  w-[6.25rem] aspect-square flex items-center justify-center">
				<Image
					width={50}
					height={50}
					alt="icon"
					src={`/assets/icons/header/${image}`}
					className="w-auto h-auto"
				/>
			</div>
			<button className="rounded-full p-2 bg-white absolute top-0 right-0">
				<X />
			</button>
		</div>
	);
}
