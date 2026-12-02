import { describe, expect, it } from "vitest";
import {
	buildBreadcrumbSchema,
	buildCanonicalUrl,
	buildFaqSchema,
	buildPageHead,
	buildTechArticleSchema,
	buildWebApplicationSchema,
	HOME_FAQS,
	REPO_URL,
	SITE_URL,
} from "./seo";

describe("seo helpers", () => {
	it("normalizes canonical URLs", () => {
		expect(buildCanonicalUrl("/")).toBe(`${SITE_URL}/`);
		expect(buildCanonicalUrl("/guide")).toBe(`${SITE_URL}/guide`);
		expect(buildCanonicalUrl("security/")).toBe(`${SITE_URL}/security`);
	});

	it("builds page head metadata, canonical link, and JSON-LD scripts", () => {
		const head = buildPageHead({
			title: "TOTP Guide — 2FA Manager",
			description: "Learn how TOTP works.",
			path: "/guide",
			ogType: "article",
			jsonLd: [
				buildTechArticleSchema({
					headline: "TOTP Guide",
					description: "Learn how TOTP works.",
					path: "/guide",
				}),
			],
		});

		expect(head.meta).toContainEqual({ title: "TOTP Guide — 2FA Manager" });
		expect(head.meta).toContainEqual({
			name: "description",
			content: "Learn how TOTP works.",
		});
		expect(head.meta).toContainEqual({
			property: "og:type",
			content: "article",
		});
		expect(head.meta).toContainEqual({
			property: "og:url",
			content: `${SITE_URL}/guide`,
		});
		expect(head.links).toEqual([
			{ rel: "canonical", href: `${SITE_URL}/guide` },
		]);
		expect(head.scripts).toHaveLength(1);
		expect(head.scripts[0]?.type).toBe("application/ld+json");
		expect(JSON.parse(head.scripts[0]?.children ?? "{}")).toMatchObject({
			"@type": "TechArticle",
			url: `${SITE_URL}/guide`,
		});
	});

	it("builds WebApplication schema with MIT license and free offer", () => {
		const schema = buildWebApplicationSchema();
		expect(schema).toMatchObject({
			"@context": "https://schema.org",
			"@type": "WebApplication",
			url: `${SITE_URL}/`,
			isAccessibleForFree: true,
			license: "https://opensource.org/licenses/MIT",
			codeRepository: REPO_URL,
			offers: {
				"@type": "Offer",
				price: "0",
				priceCurrency: "USD",
			},
		});
	});

	it("builds FAQPage and BreadcrumbList schemas", () => {
		const faq = buildFaqSchema(HOME_FAQS);
		expect(faq["@type"]).toBe("FAQPage");
		expect(Array.isArray(faq.mainEntity)).toBe(true);
		expect((faq.mainEntity as unknown[]).length).toBe(HOME_FAQS.length);

		const crumbs = buildBreadcrumbSchema([
			{ name: "Home", path: "/" },
			{ name: "Security", path: "/security" },
		]);
		expect(crumbs).toMatchObject({
			"@type": "BreadcrumbList",
			itemListElement: [
				{
					"@type": "ListItem",
					position: 1,
					name: "Home",
					item: `${SITE_URL}/`,
				},
				{
					"@type": "ListItem",
					position: 2,
					name: "Security",
					item: `${SITE_URL}/security`,
				},
			],
		});
	});
});
