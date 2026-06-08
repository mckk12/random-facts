export default function DotsLoader() {
	return (
		<>
			<div className="flex items-center gap-1.5" aria-live="polite" aria-label="Loading">
				<span className="h-4 w-4 rounded-full bg-[#f35f49] animate-pulse [animation-duration:1.4s] [animation-timing-function:ease-in-out] [animation-iteration-count:infinite] [animation-delay:0s]" />
				<span className="h-4 w-4 rounded-full bg-[#f35f49] animate-pulse [animation-duration:1.4s] [animation-timing-function:ease-in-out] [animation-iteration-count:infinite] [animation-delay:0.2s]" />
				<span className="h-4 w-4 rounded-full bg-[#f35f49] animate-pulse [animation-duration:1.4s] [animation-timing-function:ease-in-out] [animation-iteration-count:infinite] [animation-delay:0.4s]" />
			</div>
		</>
	);
}