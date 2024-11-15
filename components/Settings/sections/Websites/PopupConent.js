import Upload from "@components/ui/Upload";
import Delete from "@components/ui/Delete";
import ImageWithFallback from "@components/ui/ImageWithFallback";

import Input from "@components/ui/Input";

export default function PopupConent({ data, setData }) {
	console.log(data);

	return (
		<div className="flex flex-col settingsMenuNormal:flex-row  ~gap-6/10 ">
			<div className=" flex flex-col justify-center items-center gap-4">
				<ImageWithFallback
					alt="rahtal settings image"
					width={200}
					height={160}
					draggable={false}
					src={""}
					fallBack={
						"/assets/images/placeholders/websites-placeholder-settings.png"
					}
					className="w-[200px] h-[160px] !shrink-0 rounded-lg  "
				/>

				<div className="flex gap-8">
					<Upload
						buttonClassName="!p-3 !rounded-full w-fit bg-[#F0F6FE] "
						iconClassName="w-8 h-8 text-blue"
						handleUpload={() => {
							console.log("dupload");
						}}
					/>
					<Delete
						buttonClassName="!p-3 !rounded-full w-fit bg-lightRed "
						iconClassName="w-8 h-8 text-red "
						handleDelete={() => {
							console.log("delete");
						}}
					/>
				</div>
			</div>

			<div className="flex-1 flex flex-col gap-2">
				<Input
					label={"שם מערכת"}
					id="name"
					name="name"
					placeholder="---"
					className="placeholder:text-blue text-m"
					handleChange={() => console.log("change")}
					value={""}
				/>
				<Input
					label={"הסבר קצר"}
					id="description"
					name="description"
					placeholder="---"
					className="placeholder:text-blue text-m"
					handleChange={() => console.log("change")}
					value={""}
				/>
				<Input
					label={"קישור למערכת"}
					id="link"
					name="link"
					placeholder="---"
					className="placeholder:text-blue text-m"
					handleChange={() => console.log("change")}
					value={""}
				/>
			</div>
		</div>
	);
}
