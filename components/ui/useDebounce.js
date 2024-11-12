import debounce from "lodash.debounce";
import { useMemo, useRef } from "react";

const useDebounce = (callback, delay) => {
	const ref = useRef();

	ref.current = callback;

	const debouncedCallback = useMemo(() => {
		const func = () => {
			ref.current?.();
		};

		return debounce(func, delay);
	}, []);

	return debouncedCallback;
};
export default useDebounce;
