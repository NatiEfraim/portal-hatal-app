"use client";
import "@styles/tiptap.css";
import { useEditor, EditorContent } from "@tiptap/react";
import Heading from "@tiptap/extension-heading";
import Text from "@tiptap/extension-text";
import Paragraph from "@tiptap/extension-paragraph";
import Document from "@tiptap/extension-document";
import Bold from "@tiptap/extension-bold";
import { Color } from "@tiptap/extension-color";
import TextStyle from "@tiptap/extension-text-style";
import CharacterCount from "@tiptap/extension-character-count";
import Placeholder from "@tiptap/extension-placeholder";
import History from "@tiptap/extension-history";
import Menu from "./Menu";
import CharCounter from "./CharCounter";
import clsx from "clsx";

const Editor = ({ data, setData }) => {
	const limit = 500;

	const editor = useEditor({
		content: data,
		immediatelyRender: false,
		autofocus: false,
		editorProps: {
			attributes: {
				class:
					"prose prose-sm sm:prose lg:prose-lg xl:prose-2xl  focus:outline-none p-2  text-[24px]",
			},
		},

		onUpdate: ({ editor }) => {
			setData((prevData) => ({ ...prevData, hero: editor.getJSON() }));
		},

		extensions: [
			Document,
			Paragraph,
			Text,
			History,
			Heading.configure({ levels: [1, 2, 3] }),
			Bold,
			Placeholder.configure({ placeholder: "כתוב משהו..." }),
			CharacterCount.configure({
				limit,
			}),
			TextStyle,
			Color,
		],
	});

	if (!editor) {
		return null;
	}

	return (
		<>
			<div className="flex flex-col">
				<h2 className="text-lightGray w-fit text-base">
					עריכת מלל העמוד הראשי
				</h2>
				<p className="w-fit text-blue text-sm">
					ניתן לבחור צבעים מבין רשימת הצבעים, צבע לבן יופיע שחור בעריכה וישתנה
					ללבן בעת שמירת השינויים.
				</p>
			</div>

			<div className="h-full flex flex-col shrink-0 ">
				<Menu editor={editor} />
				<div
					className={clsx(
						"h-full relative focus-within:border-lightBlue  border-r border-l border-b rounded-b-lg flex flex-col justify-between pr-1 "
					)}
					onClick={() => editor.chain().focus()}
				>
					<EditorContent
						editor={editor}
						className={clsx(
							"editor overflow-auto scrollbar overscroll-contain pr-1",
							{ "pointer-events-none": !editor?.isFocused }
						)}
					/>
					<CharCounter editor={editor} limit={limit} />
				</div>
			</div>
		</>
	);
};

export default Editor;
