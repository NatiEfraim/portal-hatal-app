export function validateField(required, value, pattern) {
	let error = "";

	if (required && !value) {
		error = "שדה זה חובה";
	} else if (pattern && !new RegExp(pattern).test(value)) {
		error = "פורמט לא תקין";
	}

	return error;
}
