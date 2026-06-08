import type {
	RandomFactResponse,
	NumberFactResponse,
	KanyeQuoteResponse,
	RandomJokeResponse
} from "@/lib/types/api.types";

export function isRandomFactResponse(value: unknown): value is RandomFactResponse {
	if (typeof value !== "object" || value === null) return false;
	const obj = value as Record<string, unknown>;
	return (
		typeof obj.id === "string" &&
		typeof obj.text === "string" &&
		typeof obj.source === "string" &&
		typeof obj.source_url === "string" &&
		typeof obj.language === "string" &&
		typeof obj.permalink === "string"
	);
}

export function isNumberFactResponse(value: unknown): value is NumberFactResponse {
	if (typeof value !== "object" || value === null) return false;
	const obj = value as Record<string, unknown>;
	return (
		typeof obj.text === "string" &&
		typeof obj.number === "number" &&
		typeof obj.found === "boolean" &&
		typeof obj.type === "string"
	);
}

export function isKanyeQuoteResponse(value: unknown): value is KanyeQuoteResponse {
	if (typeof value !== "object" || value === null) return false;
	const obj = value as Record<string, unknown>;
	return typeof obj.quote === "string";
}

export function isRandomJokeResponse(value: unknown): value is RandomJokeResponse {
	if (typeof value !== "object" || value === null) return false;
	const obj = value as Record<string, unknown>;
	return (
		typeof obj.id === "number" &&
		typeof obj.type === "string" &&
		typeof obj.setup === "string" &&
		typeof obj.punchline === "string"
	);
}
