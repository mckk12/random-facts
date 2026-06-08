export interface KanyeQuoteResponse {
    quote: string;
}

export interface RandomJokeResponse {
    id: number;
    type: string;
    setup: string;
    punchline: string;
}

export interface RandomFactResponse {
    id: string;
    text: string;
    source: string;
    source_url: string;
    language: string;
    permalink: string;
}

export interface NumberFactResponse {
    text: string;
    number: number;
    found: boolean;
    type: string;
}
