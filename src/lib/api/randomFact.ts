import { API_SOURCES } from "@/lib/constants/categories";
import { RandomFactResponse } from "@/lib/types/api.types";
import { UpstreamHttpError } from "@/lib/errors/factErrors";

export async function getRandomFact(): Promise<RandomFactResponse> {
	const response = await fetch(API_SOURCES.RANDOM_FACT.url, {
		cache: "no-store"
	});

	if (!response.ok) {
		throw new UpstreamHttpError(
			"RANDOM_FACT",
			API_SOURCES.RANDOM_FACT.url,
			response.status,
			response.statusText
		);
	}

	return response.json() as Promise<RandomFactResponse>;
}
