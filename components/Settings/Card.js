import ImageWithFallback from "@components/ui/ImageWithFallback";
import Input from "@components/ui/Input";
import Image from "next/image";

export default function Card({ data }) {
	console.log("data", data);
	// TODO: figure out what to do with the image in lower resolutions
	return (
		<div className="bg-settingsBg  rounded-2xl px-6 py-7 flex-1">
			<div className="w-full h-full flex gap-6">
				<div className="shrink-0 hidden settingsMenuShort:block">
					<ImageWithFallback
						alt="card image"
						width={200}
						height={160}
						draggable={false}
						src={data?.image_url || ""}
						fallBack={
							"/assets/images/placeholders/websites-placeholder-settings.png"
						}
						className="w-[200px] h-[160px] !shrink-0"
					/>
				</div>
				<div className="flex-1 flex flex-col gap-2">
					<Input
						type="text"
						id={data?.uuid}
						name="name"
						// handleChange={}
						// value={}
						placeholder="שם"
						required={true}
						disabled={false}
						className="text-ml leading-none !py-[4.5px] !border-[#EDEDED] font-bold truncate "
					/>
					<Input
						type="text"
						id={data?.uuid}
						name="description"
						// handleChange={}
						// value={}
						placeholder="תיאור"
						required={true}
						disabled={false}
						className="text-m py-[7px] !border-[#EDEDED] truncate"
					/>
					<Input
						type="text"
						id={data?.uuid}
						name="link"
						// handleChange={}
						// value={}
						placeholder="קישור"
						required={true}
						disabled={false}
						className="text-m py-[7px] !border-[#EDEDED] truncate"
					/>
				</div>
			</div>
		</div>
	);
}
