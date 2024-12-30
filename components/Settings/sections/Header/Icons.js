import Icon from "./Icon";

export default function Icons({ data }) {
	console.log("data", data);

	return (
		<div className="flex gap-4">
			{data?.map((icon) => (
				<Icon image={icon?.image} uuid={icon?.uuid} />
			))}
		</div>
	);
}
