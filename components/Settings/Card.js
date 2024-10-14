import Input from "@components/ui/Input";
import Image from "next/image";

export default function Card({ data }) {
	console.log("data", data);

	return (
		<div className="bg-settingsBg  rounded-lg px-6 py-7">
			<div className="w-full h-full flex gap-6">
				<div>
					<Image
						alt="card image"
						src={data?.image_url}
						width={200}
						height={160}
						className="w-[200px] h-[160px]"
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
						className="text-ml leading-none !py-[4.5px] !border-[#EDEDED] font-bold "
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
						className="text-m py-[7px] !border-[#EDEDED]"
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
						className="text-m py-[7px] !border-[#EDEDED]"
					/>
				</div>
			</div>
		</div>
	);
}
