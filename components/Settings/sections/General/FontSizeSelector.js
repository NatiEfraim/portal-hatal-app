import Button from "@components/ui/Button";
import { Minus, Plus } from "lucide-react";

export default function FontSizeSelector({ editor }) {
	return (
		<div className="flex items-center gap-1">
			<Button className="!p-1 font-bold  !rounded-full">
				<Plus />
			</Button>
			<div className="text-base bg-white text-blue rounded-lg p-1 cursor-pointer">
				{editor?.getAttributes("textStyle")?.fontSize ?? 16}
			</div>
			<Button className="!p-1 font-bold !rounded-full">
				<Minus />
			</Button>
		</div>
	);
}
