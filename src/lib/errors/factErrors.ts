import type { Category } from "@/lib/constants/categories";

export class InvalidCategoryError extends Error {
	readonly category: string | null;

	constructor(category: string | null) {
		super(
			category
				? `Unsupported category: ${category}`
				: "Missing category"
		);
		this.category = category;
		this.name = "InvalidCategoryError";
	}
}

export class InvalidInputError extends Error {
	readonly expectedType: string;

	constructor(message: string, expectedType: string = "number") {
		super(message);
		this.expectedType = expectedType;
		this.name = "InvalidInputError";
	}
}

export class UpstreamApiError extends Error {
	readonly category: Category;
	readonly cause?: unknown;

	constructor(category: Category, message: string, cause?: unknown) {
		super(message);
		this.category = category;
		if (cause !== undefined) {
			this.cause = cause;
		}
		this.name = "UpstreamApiError";
	}
}

export class UpstreamHttpError extends UpstreamApiError {
	readonly url: string;
	readonly status: number;
	readonly statusText: string;

	constructor(category: Category, url: string, status: number, statusText: string) {
		super(
			category,
			`Upstream API request failed for ${category} (${url}): ${status} ${statusText}`
		);
		this.url = url;
		this.status = status;
		this.statusText = statusText;
		this.name = "UpstreamHttpError";
	}
}

export class UpstreamTransportError extends UpstreamApiError {
	constructor(category: Category, message: string, cause?: unknown) {
		super(category, message, cause);
		this.name = "UpstreamTransportError";
	}
}

export class UpstreamResponseValidationError extends UpstreamApiError {
	constructor(category: Category, message: string, cause?: unknown) {
		super(category, message, cause);
		this.name = "UpstreamResponseValidationError";
	}
}

export class InvalidResponseError extends Error {
	readonly category: Category;

	constructor(category: Category, message: string) {
		super(message);
		this.category = category;
		this.name = "InvalidResponseError";
	}
}