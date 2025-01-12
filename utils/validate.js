export function validateField(required, value, pattern) {
	let error = "";

	if (required && !value) {
		error = "שדה זה חובה";
	} else if (pattern && !new RegExp(pattern).test(value)) {
		error = "פורמט לא תקין";
	}

	return error;
}

export function normalizeObject(obj) {
	if (Array.isArray(obj)) {
		return obj.map(normalizeObject).sort((a, b) => {
			if (typeof a === "object" && typeof b === "object") {
				return JSON.stringify(a).localeCompare(JSON.stringify(b));
			}
			return a > b ? 1 : -1;
		});
	} else if (obj && typeof obj === "object") {
		return Object.keys(obj)
			.sort()
			.reduce((sorted, key) => {
				sorted[key] = normalizeObject(obj[key]);
				return sorted;
			}, {});
	}
	return obj;
}
