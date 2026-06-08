import type { Category } from "@/lib/constants/categories";

export interface FactOutput {
	category: Category;
	title: string;
	description: string;
	content: string;
}

export interface CategorySelectProps {
	selectedCategory: Category | null;
	onSelectCategory: (category: Category) => void;
}

export interface FactControlsProps {
	selectedCategory: Category | null;
	onSelectCategory: (category: Category) => void;
	onFetchFact: (category: Category, query?: string) => void;
	loading: boolean;
}

export interface FactInputFormProps {
	onSubmit: (query: string) => void;
	loading: boolean;
	inputType?: "text" | "number";
}

export interface FactDisplayProps {
	data: FactOutput | null;
	error: string | null;
	loading: boolean;
}

export interface FactCardProps {
	fact?: FactOutput;
	loading?: boolean;
}

export interface UseFactState {
	category: Category | null;
	data: FactOutput | null;
	error: string | null;
	loading: boolean;
}

export interface UseFactReturn extends UseFactState {
	setCategory: (category: Category) => void;
	fetchFact: (category: Category, query?: string) => void;
}