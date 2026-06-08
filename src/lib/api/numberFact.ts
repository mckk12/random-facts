import { API_SOURCES } from "@/lib/constants/categories";
import { NumberFactResponse } from "@/lib/types/api.types";
import { UpstreamHttpError } from "@/lib/errors/factErrors";

export async function getNumberFact(number: string): Promise<NumberFactResponse> {
    const response = await fetch(`${API_SOURCES.NUMBER_FACT.url}${number}?json`, {
        cache: "no-store"
    });

    if (!response.ok) {
        throw new UpstreamHttpError(
            "NUMBER_FACT",
            `${API_SOURCES.NUMBER_FACT.url}${number}?json`,
            response.status,
            response.statusText
        );
    }

    return response.json() as Promise<NumberFactResponse>;
}