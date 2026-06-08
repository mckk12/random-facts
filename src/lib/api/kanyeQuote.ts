import { API_SOURCES } from "@/lib/constants/categories";
import { KanyeQuoteResponse } from "@/lib/types/api.types";
import { UpstreamHttpError } from "@/lib/errors/factErrors";

export async function getKanyeQuote(): Promise<KanyeQuoteResponse> {
	const response = await fetch(API_SOURCES.KANYE_QUOTE.url, {
		cache: "no-store"
	});

	if (!response.ok) {
		throw new UpstreamHttpError(
			"KANYE_QUOTE",
			API_SOURCES.KANYE_QUOTE.url,
			response.status,
			response.statusText
		);
	}

	return response.json() as Promise<KanyeQuoteResponse>;
}
