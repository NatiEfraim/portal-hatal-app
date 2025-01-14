<label
	className="relative group flex h-full rounded-lg overflow-hidden "
	htmlFor="headings"
>
	<select
		id="headings"
		tabIndex={-1}
		className={` bg-inherit text-base font-semibold focus:outline-none z-10 ${
			editor.isActive("heading", { level: 1 }) ||
			editor.isActive("heading", { level: 2 }) ||
			editor.isActive("heading", { level: 3 })
				? "is-active"
				: ""
		}`}
		value={
			editor.isActive("heading", { level: 1 })
				? 1
				: editor.isActive("heading", { level: 2 })
				? 2
				: editor.isActive("heading", { level: 3 })
				? 3
				: editor.isActive("paragraph")
				? 4
				: ""
		}
		onChange={(e) => {
			const level = Number(e.target.value);
			if (level === 4) {
				editor.chain().focus().setParagraph().run();
			} else {
				editor.chain().focus().toggleHeading({ level }).run();
			}
		}}
	>
		<option value={1}>כותרת 1</option>
		<option value={2}>כותרת 2</option>
		<option value={3}>כותרת 3</option>
		<option value={4}>טקסט</option>
	</select>
	<span className="absolute w-full h-full top-0 left-0 bg-black opacity-0   transition-opacity duration-300 group-hover:opacity-10   " />
</label>;
