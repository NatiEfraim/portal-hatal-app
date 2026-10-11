import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
	...nextVitals,
	{
		rules: {
			"react/no-unescaped-entities": "off",
			// fetch-on-mount effects are used throughout; the rule targets the React Compiler
			"react-hooks/set-state-in-effect": "warn",
		},
	},
	globalIgnores([".next/**", "node_modules/**", "app-version-2/**", "ADFS/**"]),
]);
