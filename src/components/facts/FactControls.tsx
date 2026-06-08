import CategorySelect from "@/components/facts/CategorySelect";
import FactInputForm from "@/components/facts/FactInputForm";
import { API_SOURCES } from "@/lib/constants/categories";
import type { FactControlsProps } from "@/lib/types/fact.types";

export default function FactControls({
	selectedCategory,
	onSelectCategory,
	onFetchFact,
	loading
}: FactControlsProps) {
	const source = selectedCategory ? API_SOURCES[selectedCategory] : null;
	const requiresInput = source ? source.requiresInput : false;
	const inputType = source && "inputType" in source ? source.inputType : "text";

	return (
		<section className="space-y-4">
			<div className="space-y-1">
				<p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-50/60">
					Choose your option
				</p>
			</div>
			<CategorySelect
				selectedCategory={selectedCategory}
				onSelectCategory={onSelectCategory}
			/>

			{requiresInput ? (
				<FactInputForm 
					key={selectedCategory} // Reset stanu formularza przy zmianie kategorii
					onSubmit={(query) => {
						if (selectedCategory) onFetchFact(selectedCategory, query);
					}} 
					loading={loading}
					inputType={inputType}
				/>
			) : null}
		</section>
	);
}
