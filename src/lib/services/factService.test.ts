import { describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
	getKanyeQuote: vi.fn(),
	getRandomFact: vi.fn(),
	getRandomJoke: vi.fn(),
	getNumberFact: vi.fn()
}));

vi.mock("@/lib/api/kanyeQuote", () => ({
	getKanyeQuote: mocks.getKanyeQuote
}));

vi.mock("@/lib/api/randomFact", () => ({
	getRandomFact: mocks.getRandomFact
}));

vi.mock("@/lib/api/randomJoke", () => ({
	getRandomJoke: mocks.getRandomJoke
}));

vi.mock("@/lib/api/numberFact", () => ({
	getNumberFact: mocks.getNumberFact
}));

import {
	InvalidCategoryError,
	InvalidInputError,
	InvalidResponseError,
	UpstreamHttpError,
	UpstreamResponseValidationError,
	UpstreamTransportError
} from "@/lib/errors/factErrors";
import { getFactOutput } from "@/lib/services/factService";

describe("getFactOutput", () => {
	it("maps random fact content into the app model", async () => {
		mocks.getRandomFact.mockResolvedValue({
			id: "1",
			text: "A useful fact",
			source: "source",
			source_url: "https://example.com",
			language: "en",
			permalink: "https://example.com/fact"
		});

		await expect(getFactOutput("RANDOM_FACT")).resolves.toEqual({
			category: "RANDOM_FACT",
			title: "Random Fact",
			description: "Learning something new",
			content: "A useful fact"
		});
	});

	it("fetches and maps number fact correctly when providing a valid query", async () => {
		mocks.getNumberFact.mockResolvedValue({
			text: "42 is the answer",
			number: 42,
			found: true,
			type: "trivia"
		});

		await expect(getFactOutput("NUMBER_FACT", "42")).resolves.toEqual({
			category: "NUMBER_FACT",
			title: "Random Number Fact",
			description: "Fun with numbers",
			content: "42 is the answer"
		});
	});

	it("throws InvalidInputError for missing or invalid query for number fact", async () => {
		await expect(getFactOutput("NUMBER_FACT", null)).rejects.toBeInstanceOf(InvalidInputError);
		await expect(getFactOutput("NUMBER_FACT", "abc")).rejects.toBeInstanceOf(InvalidInputError);
		await expect(getFactOutput("NUMBER_FACT", "1e2")).rejects.toBeInstanceOf(InvalidInputError);
	});

	it("rejects invalid categories with a typed error", async () => {
		await expect(getFactOutput("UNKNOWN_CAT" as never)).rejects.toBeInstanceOf(InvalidCategoryError);
	});

	it("wraps response validation errors in UpstreamResponseValidationError", async () => {
		mocks.getRandomFact.mockRejectedValue(
			new InvalidResponseError("RANDOM_FACT", "Missing required field: text")
		);

		await expect(getFactOutput("RANDOM_FACT")).rejects.toBeInstanceOf(UpstreamResponseValidationError);
	});

	it("wraps transport errors in UpstreamTransportError", async () => {
		mocks.getRandomJoke.mockRejectedValue(
			new UpstreamHttpError("RANDOM_JOKE", "https://example.com/joke", 503, "Service Unavailable")
		);

		await expect(getFactOutput("RANDOM_JOKE")).rejects.toBeInstanceOf(UpstreamTransportError);
	});
});