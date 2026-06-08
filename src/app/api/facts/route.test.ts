import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
	getFactOutput: vi.fn()
}));

vi.mock("@/lib/services/factService", () => ({
	getFactOutput: mocks.getFactOutput
}));

import { GET } from "@/app/api/facts/route";
import {
	InvalidCategoryError,
	InvalidInputError,
	UpstreamResponseValidationError,
	UpstreamTransportError
} from "@/lib/errors/factErrors";

describe("GET /api/facts", () => {
	beforeEach(() => {
		mocks.getFactOutput.mockReset();
	});

	it("returns 400 when the category is missing", async () => {
		mocks.getFactOutput.mockRejectedValue(new InvalidCategoryError(null));
		const response = await GET(new NextRequest("http://localhost/api/facts"));

		expect(response.status).toBe(400);
		await expect(response.json()).resolves.toEqual({
			error: "Missing category"
		});
	});

	it("returns 400 when the category is invalid", async () => {
		mocks.getFactOutput.mockRejectedValue(new InvalidCategoryError("UNKNOWN"));
		const response = await GET(
			new NextRequest("http://localhost/api/facts?category=UNKNOWN")
		);

		expect(response.status).toBe(400);
		await expect(response.json()).resolves.toEqual({
			error: "Unsupported category: UNKNOWN"
		});
	});

	it("returns 400 when the input is invalid", async () => {
		mocks.getFactOutput.mockRejectedValue(new InvalidInputError("Invalid input string", "number"));
		const response = await GET(
			new NextRequest("http://localhost/api/facts?category=NUMBER_FACT&query=abc")
		);

		expect(response.status).toBe(400);
		await expect(response.json()).resolves.toEqual({
			error: "Invalid input string"
		});
	});

	it("returns the mapped output for a valid category and query", async () => {
		mocks.getFactOutput.mockResolvedValue({
			category: "NUMBER_FACT",
			title: "Random Number Fact",
			description: "Fun with numbers",
			content: "42 is the answer"
		});

		const response = await GET(
			new NextRequest("http://localhost/api/facts?category=NUMBER_FACT&query=42")
		);

		expect(mocks.getFactOutput).toHaveBeenCalledWith("NUMBER_FACT", "42");
		expect(response.status).toBe(200);
		await expect(response.json()).resolves.toEqual({
			category: "NUMBER_FACT",
			title: "Random Number Fact",
			description: "Fun with numbers",
			content: "42 is the answer"
		});
	});

	it("returns 502 when the upstream fetch fails", async () => {
		mocks.getFactOutput.mockRejectedValue(
			new UpstreamTransportError("RANDOM_FACT", "Failed to fetch content for RANDOM_FACT")
		);

		const response = await GET(
			new NextRequest("http://localhost/api/facts?category=RANDOM_FACT")
		);

		expect(response.status).toBe(502);
		await expect(response.json()).resolves.toEqual({
			error: "Failed to fetch content for RANDOM_FACT"
		});
	});

	it("returns 502 when upstream response validation fails", async () => {
		mocks.getFactOutput.mockRejectedValue(
			new UpstreamResponseValidationError(
				"RANDOM_FACT",
				"Invalid response structure from upstream API for RANDOM_FACT"
			)
		);

		const response = await GET(
			new NextRequest("http://localhost/api/facts?category=RANDOM_FACT")
		);

		expect(response.status).toBe(502);
		await expect(response.json()).resolves.toEqual({
			error: "Invalid response structure from upstream API for RANDOM_FACT"
		});
	});
});