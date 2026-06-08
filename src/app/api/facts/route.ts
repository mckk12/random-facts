import { NextRequest, NextResponse } from "next/server";

import {
	InvalidCategoryError,
	InvalidInputError,
	UpstreamResponseValidationError,
	UpstreamTransportError
} from "@/lib/errors/factErrors";
import { getFactOutput } from "@/lib/services/factService";

export async function GET(request: NextRequest) {
	const category = request.nextUrl.searchParams.get("category");
    const query = request.nextUrl.searchParams.get("query");

    try {
        const output = await getFactOutput(category, query);

		return NextResponse.json(output);
	} catch (error) {
		if (error instanceof InvalidCategoryError) {
			return NextResponse.json(
				{ error: error.message },
				{ status: 400 }
			);
		}

		if (error instanceof InvalidInputError) {
			return NextResponse.json(
				{ error: error.message },
				{ status: 400 }
			);
		}

		if (error instanceof UpstreamResponseValidationError) {
			return NextResponse.json(
				{ error: error.message },
				{ status: 502 }
			);
		}

		if (error instanceof UpstreamTransportError) {
			return NextResponse.json(
				{ error: error.message },
				{ status: 502 }
			);
		}

		return NextResponse.json(
			{ error: "Failed to fetch data from external API" },
			{ status: 502 }
		);
	}
}
