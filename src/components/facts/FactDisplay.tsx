import FactCard from "@/components/facts/FactCard";
import type { FactDisplayProps } from "@/lib/types/fact.types";

export default function FactDisplay({ data, error, loading }: FactDisplayProps) {
	if (error) {
		return (
			<div className="rounded-[28px] border border-red-400/30 bg-red-400/10 p-6 text-red-50">
				<p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-100/70">
					Something went wrong
				</p>
				<p className="mt-2 text-base leading-7">{error}</p>
			</div>
		);
	}

	if (!data && !loading) {
		return (
			<div className="rounded-[28px] border border-white/12 bg-white/5 p-6 text-stone-50/70">
				Choose your option.
			</div>
		);
	}

	return <FactCard fact={data ?? undefined} loading={loading} />;
}
