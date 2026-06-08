import { useCallback, useEffect, useRef, useState } from "react";

import { API_SOURCES, type Category } from "@/lib/constants/categories";
import type { UseFactReturn } from "@/lib/types/fact.types";
import type { FactOutput } from "@/lib/types/fact.types";

export function useFact(): UseFactReturn {
	const [category, setSelectedCategory] = useState<Category | null>(null);
	const [data, setData] = useState<FactOutput | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);
	const activeControllerRef = useRef<AbortController | null>(null);
	const requestIdRef = useRef(0);

	useEffect(() => {
		return () => {
			activeControllerRef.current?.abort();
		};
	}, []);

	const fetchFact = useCallback(async (fetchCategory: Category, query?: string) => {
		requestIdRef.current += 1;
		const currentRequestId = requestIdRef.current;
		activeControllerRef.current?.abort();
		const controller = new AbortController();
		activeControllerRef.current = controller;

		setLoading(true);
		setError(null);

		try {
			let url = `/api/facts?category=${fetchCategory}`;
			if (query) {
				url += `&query=${encodeURIComponent(query)}`;
			}

			const response = await fetch(url, { cache: "no-store", signal: controller.signal });

			if (!response.ok) {
				const payload = (await response.json().catch(() => null)) as { error?: string } | null;
				throw new Error(payload?.error || "Failed to fetch fact");
			}

			const output = (await response.json()) as FactOutput;
			if (currentRequestId === requestIdRef.current) {
				setData(output);
			}
		} catch (fetchError) {
			if (fetchError instanceof DOMException && fetchError.name === "AbortError") {
				return;
			}

			if (currentRequestId === requestIdRef.current) {
				setError(fetchError instanceof Error ? fetchError.message : "Unknown error");
			}
		} finally {
			if (currentRequestId === requestIdRef.current) {
				setLoading(false);
			}
		}
	}, []);

	const setCategory = useCallback((nextCategory: Category) => {
		setSelectedCategory(nextCategory);
		setData(null);
		setError(null);
		
		const { requiresInput } = API_SOURCES[nextCategory];

		if (!requiresInput) {
			void fetchFact(nextCategory);
		}
	}, [fetchFact]);

	return {
		category,
		data,
		error,
		loading,
		setCategory,
		fetchFact
	};
}
