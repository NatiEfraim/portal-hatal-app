import { useEffect, useMemo, useRef } from "react";

export default function FocusTrap({ children, className, dependencies = [] }) {
	const containerRef = useRef(null);
	const memoizedDependencies = useMemo(() => dependencies, [dependencies]);

	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		const updateFocusableElements = () => {
			return Array.from(
				container.querySelectorAll(
					'button:not([disabled]):not([tabindex="-1"]), ' +
						'input:not([disabled]):not([tabindex="-1"]):not(.hidden), ' +
						'[tabindex]:not([tabindex="-1"]), [tabindex="0"]'
				)
			);
		};

		let focusableElements = updateFocusableElements();
		let firstElement = focusableElements[0];
		let lastElement = focusableElements[focusableElements.length - 1];

		const handleTabKeyPress = (event) => {
			if (event.key === "Tab") {
				if (event.shiftKey && document.activeElement === firstElement) {
					event.preventDefault();
					lastElement?.focus();
				} else if (!event.shiftKey && document.activeElement === lastElement) {
					event.preventDefault();
					firstElement?.focus();
				}
			}
		};

		const handleFocusIn = (event) => {
			if (!container.contains(event.target)) {
				firstElement?.focus();
			}
		};

		const handleFocusOut = (event) => {
			if (!container.contains(event.relatedTarget)) {
				lastElement?.focus();
			}
		};

		const observer = new MutationObserver(() => {
			focusableElements = updateFocusableElements();
			firstElement = focusableElements[0];
			lastElement = focusableElements[focusableElements.length - 1];
		});

		observer.observe(container, {
			childList: true,
			subtree: true,
			attributes: true,
			attributeFilter: ["disabled", "tabindex"],
		});

		document.addEventListener("keydown", handleTabKeyPress);
		document.addEventListener("focusin", handleFocusIn);
		document.addEventListener("focusout", handleFocusOut);

		return () => {
			document.removeEventListener("keydown", handleTabKeyPress);
			document.removeEventListener("focusin", handleFocusIn);
			document.removeEventListener("focusout", handleFocusOut);
			observer.disconnect();
		};
	}, [memoizedDependencies]);

	return (
		<div className={className} ref={containerRef}>
			{children}
		</div>
	);
}
