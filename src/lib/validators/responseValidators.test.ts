import { describe, expect, it } from "vitest";

import {
	isKanyeQuoteResponse,
	isNumberFactResponse,
	isRandomFactResponse,
	isRandomJokeResponse
} from "@/lib/validators/responseValidators";

describe("response validators", () => {
	it("accepts valid random fact response", () => {
		const payload = {
			id: "abc123",
			text: "A useful fact",
			source: "source",
			source_url: "https://example.com/source",
			language: "en",
			permalink: "https://example.com/fact"
		};

		expect(isRandomFactResponse(payload)).toBe(true);
	});

	it("rejects random fact response with invalid id type", () => {
		const payload = {
			id: 1,
			text: "A useful fact",
			source: "source",
			source_url: "https://example.com/source",
			language: "en",
			permalink: "https://example.com/fact"
		};

		expect(isRandomFactResponse(payload)).toBe(false);
	});

	it("accepts valid number fact response", () => {
		const payload = {
			text: "42 is the answer",
			number: 42,
			found: true,
			type: "trivia"
		};

		expect(isNumberFactResponse(payload)).toBe(true);
	});

	it("rejects number fact response with invalid number type", () => {
		const payload = {
			text: "42 is the answer",
			number: "42",
			found: true,
			type: "trivia"
		};

		expect(isNumberFactResponse(payload)).toBe(false);
	});

	it("accepts valid kanye quote response", () => {
		const payload = {
			quote: "My greatest pain in life is that I will never be able to see myself perform live."
		};

		expect(isKanyeQuoteResponse(payload)).toBe(true);
	});

	it("rejects kanye quote response without quote field", () => {
		const payload = {
			text: "Missing quote field"
		};

		expect(isKanyeQuoteResponse(payload)).toBe(false);
	});

	it("accepts valid random joke response", () => {
		const payload = {
			id: 1,
			type: "general",
			setup: "Why did the scarecrow win an award?",
			punchline: "Because he was outstanding in his field."
		};

		expect(isRandomJokeResponse(payload)).toBe(true);
	});

	it("rejects random joke response with missing punchline", () => {
		const payload = {
			id: 1,
			type: "general",
			setup: "Why did the scarecrow win an award?"
		};

		expect(isRandomJokeResponse(payload)).toBe(false);
	});

	it("rejects non-object payloads", () => {
		expect(isRandomFactResponse(null)).toBe(false);
		expect(isNumberFactResponse("not-an-object")).toBe(false);
		expect(isKanyeQuoteResponse(42)).toBe(false);
		expect(isRandomJokeResponse(undefined)).toBe(false);
	});
});