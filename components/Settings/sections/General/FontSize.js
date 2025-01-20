import { Extension } from "@tiptap/core";
import "@tiptap/extension-text-style";

export const FontSize = Extension.create({
	name: "fontSize",

	addOptions() {
		return {
			types: ["textStyle"],
			// Set default if not provided
			defaultFontSize: 20,
			minFontSize: 20,
			maxFontSize: 64,
		};
	},

	addGlobalAttributes() {
		return [
			{
				types: this.options.types,
				attributes: {
					fontSize: {
						default: `${this.options.defaultFontSize}px`,
						parseHTML: (element) => {
							let fontSize = element.style.fontSize.replace(/['"]+/g, "");

							// If no font size is found, use the default font size
							if (!fontSize || isNaN(parseInt(fontSize, 10))) {
								fontSize = `${this.options.defaultFontSize}px`;
							}

							// Clamp font size to be between minFontSize and maxFontSize
							fontSize = parseInt(fontSize, 10);

							fontSize = Math.max(
								this.options.minFontSize,
								Math.min(this.options.maxFontSize, fontSize)
							);

							return `${fontSize}px`;
						},
						renderHTML: (attributes) => {
							if (!attributes.fontSize) {
								return {};
							}
							return {
								style: `font-size: ${attributes.fontSize}`,
							};
						},
					},
				},
			},
		];
	},

	addCommands() {
		return {
			setFontSize:
				(fontSize) =>
				({ chain }) => {
					const clampedFontSize = Math.max(
						this.options.minFontSize,
						Math.min(
							this.options.maxFontSize,
							parseInt(fontSize, 10) || this.options.defaultFontSize
						)
					);

					return chain()
						.setMark("textStyle", { fontSize: `${clampedFontSize}px` })
						.run();
				},
			unsetFontSize:
				() =>
				({ chain }) => {
					return chain()
						.setMark("textStyle", {
							fontSize: `${this.options.defaultFontSize}px`,
						})
						.run();
				},
		};
	},

	onCreate({ editor }) {
		editor
			.chain()
			.setMark("textStyle", { fontSize: `${this.options.defaultFontSize}px` })
			.run();
	},
});
