import InlineInput from "@components/ui/InlineInput";
import Input from "@components/ui/Input";

export default function PopupConent({ data, setData }) {
	return (
		<div className="flex">
			<InlineInput
				label="שם מלא"
				containerStyles="bg-[#F0F6FE] py-3 pr-5 pl-2"
				labelStyles="text-[#2884F4] w-fit text-opacity-50"
				inputStyles=""
			/>
			<InlineInput />
		</div>
	);
}
