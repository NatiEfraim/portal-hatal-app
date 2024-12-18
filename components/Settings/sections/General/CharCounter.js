export default function CharCounter({ editor, limit }) {
	const percentage = editor
		? Math.round((100 / limit) * editor.storage.characterCount.characters())
		: 0;
	return (
		<div
			className={`character-count flex items-center absolute bottom-1 left-2 select-none pointer-events-none  ${
				editor.storage.characterCount.characters() === limit
					? "character-count--warning"
					: ""
			}`}
		>
			<svg height="28" width="28" viewBox="0 0 20 20">
				<circle r="10" cx="10" cy="10" fill="#e9ecef" />
				<circle
					r="5"
					cx="10"
					cy="10"
					fill="transparent"
					stroke="currentColor"
					strokeWidth="10"
					strokeDasharray={`calc(${percentage} * 31.4 / 100) 31.4`}
					transform="rotate(-90) translate(-20)"
				/>
				<circle r="6" cx="10" cy="10" fill="white" />
			</svg>
			<span className="text-base font-medium">
				{editor?.storage?.characterCount.characters()} / {limit} תווים
			</span>
		</div>
	);
}
