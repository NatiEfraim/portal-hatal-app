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
				className={clsx("w-1/3  min-w-[300px]  h-auto ", width)}
				priority
			/>
			<span className="text-lg">{text}</span>
		</div>
	);
}
