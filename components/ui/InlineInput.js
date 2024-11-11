import clsx from "clsx";

export default function InlineInput({
	label,
	containerStyles,
	labelStyles,
	inputStyles,
	max,
}) {
	return (
		<div className={clsx("flex   items-center rounded-lg", containerStyles)}>
			<div className="w-1/2">
				<label className={clsx("w-fit bg-transparent", labelStyles)}>
					{label}
				</label>
			</div>
			<div className="w-1/2">
				<input
					type="text"
					placeholder="---"
					max={max}
					className={clsx(
						"w-fit bg-transparent outline-none text-right ",
						inputStyles
					)}
				/>
			</div>
		</div>
	);
}
