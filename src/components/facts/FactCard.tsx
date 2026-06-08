import DotsLoader from "@/components/ui/dots-loader";
import type { FactCardProps } from "@/lib/types/fact.types";

export default function FactCard({ fact, loading = false }: FactCardProps) {
	const title = loading ? "Please wait a moment" : fact?.title ?? "";
	const content = fact?.content ?? "";

	return (
		<article className="space-y-5 rounded-[28px] border border-white/12 bg-[#fffaf6] p-6 text-stone-950 shadow-[0_20px_50px_rgba(15,23,42,0.14)] sm:p-8">
			<div className="space-y-2">
				<h2 className="text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">
					{title}
				</h2>
			</div>
			{loading ? (
				<div className="flex min-h-12 items-center justify-center">
					<DotsLoader />
				</div>
			) : (
				<p className="text-lg leading-8 text-stone-800 sm:text-xl">
					{content}
				</p>
			)}
		</article>
	);
}
