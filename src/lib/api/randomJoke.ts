import { API_SOURCES } from "@/lib/constants/categories";
import { RandomJokeResponse } from "@/lib/types/api.types";
import { UpstreamHttpError } from "@/lib/errors/factErrors";

export async function getRandomJoke(): Promise<RandomJokeResponse> {
	const response = await fetch(API_SOURCES.RANDOM_JOKE.url, {
		cache: "no-store"
	});

	if (!response.ok) {
		throw new UpstreamHttpError(
			"RANDOM_JOKE",
			API_SOURCES.RANDOM_JOKE.url,
			response.status,
			response.statusText
		);
	}

	return response.json() as Promise<RandomJokeResponse>;
}
