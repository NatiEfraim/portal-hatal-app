export function validateSearch(value) {
	const regex = /[^a-zA-Z0-9,' "]/g;
	return value.replace(regex, "");
}
