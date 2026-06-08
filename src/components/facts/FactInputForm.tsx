import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { FactInputFormProps } from "@/lib/types/fact.types";

export default function FactInputForm({ onSubmit, loading, inputType = "text" }: FactInputFormProps) {
	const [query, setQuery] = useState("");
	const inputId = "fact-query-input";
	const normalizedQuery = query.trim();

	const handleAction = () => {
		if (normalizedQuery) {
			onSubmit(normalizedQuery);
		}
	};

	return (
		<form 
			className="flex flex-col sm:flex-row gap-3 pt-2" 
			action={handleAction}
		>
			<label htmlFor={inputId} className="sr-only">
				{inputType === "number" ? "Enter a number" : "Enter your query"}
			</label>
			<div className="flex-1">
				<Input 
					id={inputId}
					type={inputType} 
					fullWidth
					placeholder={inputType === "number" ? "Type a number (e.g. 42)..." : "Type your query..."} 
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					required
					disabled={loading}
				/>
			</div>
			<Button type="submit" disabled={loading || !normalizedQuery}>
				Get Fact
			</Button>
		</form>
	);
}