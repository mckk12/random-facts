export default function Header() {
	return (
		<header className="max-w-3xl space-y-4">
			<h1 className="max-w-xl text-[clamp(2.5rem,6vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.06em] text-stone-50">
				What are you feeling like today?
			</h1>
			<p className="max-w-2xl text-base leading-7 text-stone-50/75 sm:text-lg">
				Pick a button below, read the short description and get surprised.
			</p>
		</header>
	);
}
