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
					'button:not([disabled]):not([tabIndex="-1"]), input:not([disabled]):not([tabIndex="-1"]):not(.hidden), [tabindex]:not([tabindex="-1"]), [tabindex="0"]'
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
					lastElement.focus();
				} else if (!event.shiftKey && document.activeElement === lastElement) {
					event.preventDefault();
					firstElement.focus();
				}
			}
		};

		const observer = new MutationObserver(() => {
			focusableElements = updateFocusableElements();
			firstElement = focusableElements[0];
			lastElement = focusableElements[focusableElements.length - 1];
		});

		observer.observe(container, {
			attributes: true,
			subtree: true,
			attributeFilter: ["disabled"],
		});

		document.addEventListener("keydown", handleTabKeyPress);

		return () => {
			document.removeEventListener("keydown", handleTabKeyPress);
			observer.disconnect();
		};
	}, [memoizedDependencies]);

	return (
		<div
			className={className}
			ref={containerRef}
		>
			{children}
		</div>
	);
}
