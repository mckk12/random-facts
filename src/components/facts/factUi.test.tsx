import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import FactDisplay from "@/components/facts/FactDisplay";
import FactInputForm from "@/components/facts/FactInputForm";

describe("fact UI", () => {
	it("renders an accessible input label", () => {
		const html = renderToStaticMarkup(
			<FactInputForm onSubmit={vi.fn()} loading={false} inputType="number" />
		);

		expect(html).toContain('for="fact-query-input"');
		expect(html).toContain("Enter a number");
	});

	it("renders the empty state copy", () => {
		const html = renderToStaticMarkup(
			<FactDisplay data={null} error={null} loading={false} />
		);

		expect(html).toContain("Choose your option.");
	});
});