import { Button } from "@/components/ui/button";
import { API_SOURCES, CATEGORIES } from "@/lib/constants/categories";
import type { CategorySelectProps } from "@/lib/types/fact.types";

export default function CategorySelect({
	selectedCategory,
	onSelectCategory
}: CategorySelectProps) {
	return (
		<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
			{CATEGORIES.map((category) => {
				const source = API_SOURCES[category];
				const isActive = category === selectedCategory;

				
				return (
					<Button
						key={category}
						variant={isActive ? "solid" : "outline"}
						fullWidth
						onClick={() => onSelectCategory(category)}
						aria-pressed={isActive}
						className="flex-col items-start gap-1.5 text-left"
					>
						<span className={`text-sm font-normal ${isActive ? "text-white/85" : "text-stone-50/70"}`}>
							{source.description}
						</span>
					</Button>
				);
			})}
		</div>
	);
}
