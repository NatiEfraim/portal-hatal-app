import clsx from "clsx";
import Image from "next/image";

export default function SectionNotFound({ text, image, width }) {
	return (
		<div className="w-full flex-1 flex flex-col items-center gap-2 justify-center">
			<Image
				src={image}
				width={677}
				height={450}
				alt="notFound image"
				className={clsx("w-1/4 min-w-[220px] h-auto opacity-90", width)}
				priority
			/>
			<span className="text-m font-medium text-lightGray">{text}</span>
		</div>
	);
}
