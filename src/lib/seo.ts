export const SITE_URL = "https://2fa-manager.ridhoafwani.dev";
export const REPO_URL = "https://github.com/afwaniridho/2fa-manager";
export const LICENSE_URL =
	"https://github.com/afwaniridho/2fa-manager/blob/main/LICENSE";
export const SITE_NAME = "2FA Manager";
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;
export const OG_IMAGE_ALT =
	"2FA Manager open-source browser TOTP authenticator preview with example accounts";

export type FaqItem = {
	question: string;
	answer: string;
};

export const HOME_FAQS: readonly FaqItem[] = [
	{
		question: "How does a browser-based TOTP authenticator work?",
		answer:
			"2FA Manager implements RFC 6238 time-based one-time passwords (TOTP) using your browser's native Web Crypto API (crypto.subtle). It computes HMAC-SHA-1, HMAC-SHA-256, or HMAC-SHA-512 hashes over the current 30-second (or custom) time step directly on your device.",
	},
	{
		question: "Are my 2FA secrets sent to a server?",
		answer:
			"No. All TOTP calculations happen locally in your browser, and accounts are stored only in your browser's local storage for this site address. The hosted site makes network requests only to load the static application bundle and Google Fonts.",
	},
	{
		question: "Which services and formats are supported?",
		answer:
			"Any service that supports standard RFC 6238 TOTP authenticator setup works, including GitHub, Google, AWS, Cloudflare, Discord, Microsoft, Slack, DigitalOcean, Stripe, and npm. You can add tokens using a manual Base32 setup key or an otpauth://totp provisioning URI.",
	},
	{
		question: "How do I back up or move my tokens to another browser?",
		answer:
			"Use the Export button to download a JSON backup of your saved accounts, then use Import in the target browser. Because exported JSON files contain unencrypted secrets, store them in an encrypted password manager or secure disk.",
	},
	{
		question: "Why might a service reject a generated 2FA code?",
		answer:
			"TOTP codes depend on accurate UTC time. Check that your device clock is synchronized automatically, and confirm that the token's hash algorithm (SHA-1, SHA-256, or SHA-512), digit length (6, 7, or 8), and period match what the service expects.",
	},
	{
		question: "Can I self-host 2FA Manager?",
		answer:
			"Yes. 2FA Manager is open-source under the MIT License. You can clone the repository from GitHub, customize the site URL, and deploy it to your own Cloudflare Workers account or run it locally with pnpm dev.",
	},
];

export const SECURITY_EXTRA_FAQS: readonly FaqItem[] = [
	{
		question: "Are saved secrets encrypted in browser storage?",
		answer:
			"No. Saved tokens in localStorage and exported JSON backup files are stored unencrypted, and there is no master password or vault lock. Anyone with access to your browser profile or code running on the same origin could read them, so use a trusted device and protect exported backup files.",
	},
	{
		question: "Does 2FA Manager work offline or scan QR codes?",
		answer:
			"Once the page is loaded, code generation runs locally without network calls. However, there is currently no service worker for guaranteed offline reopening, and the app does not include a camera QR code scanner or Google Authenticator migration export import.",
	},
	{
		question: "Does clearing browser site data delete my accounts?",
		answer:
			"Yes. Accounts belong solely to the current browser profile and origin, and do not sync across devices. Always export a JSON backup and keep your services' recovery codes before clearing site data or switching browsers.",
	},
];

export type JsonLdObject = Record<string, unknown>;

export function buildCanonicalUrl(path: string): string {
	if (!path || path === "/") {
		return `${SITE_URL}/`;
	}
	const normalized = path.startsWith("/") ? path : `/${path}`;
	return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

export type PageHeadOptions = {
	title: string;
	description: string;
	path: string;
	ogType?: "website" | "article";
	jsonLd?: JsonLdObject[];
};

export function buildPageHead({
	title,
	description,
	path,
	ogType = "website",
	jsonLd = [],
}: PageHeadOptions) {
	const canonicalUrl = buildCanonicalUrl(path);

	return {
		meta: [
			{ title },
			{ name: "description", content: description },
			{ property: "og:type", content: ogType },
			{ property: "og:title", content: title },
			{ property: "og:description", content: description },
			{ property: "og:url", content: canonicalUrl },
			{ name: "twitter:title", content: title },
			{ name: "twitter:description", content: description },
		],
		links: [{ rel: "canonical", href: canonicalUrl }],
		scripts: jsonLd.map((schema) => ({
			type: "application/ld+json",
			children: JSON.stringify(schema),
		})),
	};
}

export function buildWebApplicationSchema(): JsonLdObject {
	return {
		"@context": "https://schema.org",
		"@type": "WebApplication",
		name: SITE_NAME,
		alternateName: "2FA Manager Browser TOTP Authenticator",
		url: `${SITE_URL}/`,
		description:
			"Open-source browser-based TOTP authenticator and 2FA code generator. Calculate RFC 6238 verification codes locally with the Web Crypto API, add Base32 secrets or otpauth:// URIs, and export JSON backups without signing up.",
		applicationCategory: "SecurityApplication",
		operatingSystem: "Any",
		browserRequirements:
			"Requires JavaScript, Web Crypto API, and Local Storage",
		isAccessibleForFree: true,
		offers: {
			"@type": "Offer",
			price: "0",
			priceCurrency: "USD",
		},
		license: "https://opensource.org/licenses/MIT",
		codeRepository: REPO_URL,
		screenshot: OG_IMAGE_URL,
		featureList: [
			"RFC 6238 TOTP code generation via Web Crypto API",
			"SHA-1, SHA-256, and SHA-512 algorithm support",
			"6, 7, or 8 digit verification codes and custom refresh periods",
			"Manual Base32 setup keys and otpauth://totp URI import",
			"JSON backup export and import",
			"Keyboard-accessible search (/ and Cmd/Ctrl+K)",
		],
	};
}

export function buildFaqSchema(faqs: readonly FaqItem[]): JsonLdObject {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faqs.map((item) => ({
			"@type": "Question",
			name: item.question,
			acceptedAnswer: {
				"@type": "Answer",
				text: item.answer,
			},
		})),
	};
}

export function buildTechArticleSchema({
	headline,
	description,
	path,
}: {
	headline: string;
	description: string;
	path: string;
}): JsonLdObject {
	const url = buildCanonicalUrl(path);
	return {
		"@context": "https://schema.org",
		"@type": "TechArticle",
		headline,
		description,
		url,
		inLanguage: "en",
		mainEntityOfPage: url,
		image: OG_IMAGE_URL,
		author: {
			"@type": "Person",
			name: "Ridho Afwani",
			url: "https://github.com/afwaniridho",
		},
		publisher: {
			"@type": "Organization",
			name: SITE_NAME,
			url: `${SITE_URL}/`,
		},
	};
}

export function buildBreadcrumbSchema(
	items: readonly { name: string; path: string }[],
): JsonLdObject {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((entry, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: entry.name,
			item: buildCanonicalUrl(entry.path),
		})),
	};
}
