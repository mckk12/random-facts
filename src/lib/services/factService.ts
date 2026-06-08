import { API_SOURCES, CATEGORIES, type Category } from "@/lib/constants/categories";
import {
	InvalidCategoryError,
	InvalidInputError,
	InvalidResponseError,
	UpstreamHttpError,
	UpstreamResponseValidationError,
	UpstreamTransportError
} from "@/lib/errors/factErrors";
import { getKanyeQuote } from "@/lib/api/kanyeQuote";
import { getRandomFact } from "@/lib/api/randomFact";
import { getRandomJoke } from "@/lib/api/randomJoke";
import { getNumberFact } from "@/lib/api/numberFact";
import {
	isKanyeQuoteResponse,
	isNumberFactResponse,
	isRandomFactResponse,
	isRandomJokeResponse
} from "@/lib/validators/responseValidators";
import type {
	KanyeQuoteResponse,
	NumberFactResponse,
	RandomFactResponse,
	RandomJokeResponse
} from "@/lib/types/api.types";
import type { FactOutput } from "@/lib/types/fact.types";

function isCategory(value: string | null): value is Category {
	return value !== null && CATEGORIES.includes(value as Category);
}

export async function getFactOutput(category: string | null, query: string | null = null): Promise<FactOutput> {
	if (!isCategory(category)) {
		throw new InvalidCategoryError(category);
	}

	const source = API_SOURCES[category];
	const normalizedQuery = query?.trim();

	if (source.requiresInput) {
		if (!normalizedQuery) {
			throw new InvalidInputError("Query is required for this category", "non-empty string");
		}
		if (source.inputType === "number" && !/^-?\d+$/.test(normalizedQuery)) {
			throw new InvalidInputError(`Expected a valid integer for this category`, "integer string");
		}
	}

	try {
		const content = await getContent(category, normalizedQuery ?? query);

		return {
			category,
			title: source.title,
			description: source.description,
			content
		};
	} catch (cause) {
		if (cause instanceof InvalidResponseError) {
			throw new UpstreamResponseValidationError(
				category,
				`Invalid response structure from upstream API for ${category}`,
				cause
			);
		}

		if (cause instanceof UpstreamHttpError) {
			throw new UpstreamTransportError(category, cause.message, cause);
		}

		throw new UpstreamTransportError(
			category,
			`Failed to fetch content for ${category}`,
			cause
		);
	}
}

async function getContent(category: Category, query: string | null): Promise<string> {
	switch (category) {
		case "KANYE_QUOTE": {
				const data = await getKanyeQuote();
				return mapKanyeQuoteResponse(data);
		}
		case "RANDOM_JOKE": {
				const data = await getRandomJoke();
				return mapRandomJokeResponse(data);
		}
		case "RANDOM_FACT": {
				const data = await getRandomFact();
				return mapRandomFactResponse(data);
		}
		case "NUMBER_FACT": {
				const data = await getNumberFact(query ?? "");
				return mapNumberFactResponse(data);
		}
		default:
			throw new InvalidCategoryError(category);
	}
}

function mapKanyeQuoteResponse(value: unknown): string {
	if (!isKanyeQuoteResponse(value)) {
		throw new InvalidResponseError("KANYE_QUOTE", "Invalid response structure from API");
	}

	return (value as KanyeQuoteResponse).quote;
}

function mapRandomJokeResponse(value: unknown): string {
	if (!isRandomJokeResponse(value)) {
		throw new InvalidResponseError("RANDOM_JOKE", "Invalid response structure from API");
	}

	const joke = value as RandomJokeResponse;
	return `${joke.setup} ${joke.punchline}`;
}

function mapRandomFactResponse(value: unknown): string {
	if (!isRandomFactResponse(value)) {
		throw new InvalidResponseError("RANDOM_FACT", "Invalid response structure from API");
	}

	return (value as RandomFactResponse).text;
}

function mapNumberFactResponse(value: unknown): string {
	if (!isNumberFactResponse(value)) {
		throw new InvalidResponseError("NUMBER_FACT", "Invalid response structure from API");
	}

	return (value as NumberFactResponse).text;
}
