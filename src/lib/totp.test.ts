import { describe, expect, it } from "vitest";

import {
	decodeBase32,
	encodeBase32,
	generateTotp,
	generateTotpPair,
	parseOtpAuthUri,
} from "./totp";

describe("totp", () => {
	it("round-trips Base32 secrets", () => {
		const bytes = new Uint8Array([72, 101, 108, 108, 111, 33]);

		expect(decodeBase32(encodeBase32(bytes))).toEqual(bytes);
	});

	it("matches RFC 6238 SHA-1 test vectors", async () => {
		const secret = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ";
		const vectors = [
			[59_000, "94287082"],
			[1_111_111_109_000, "07081804"],
			[1_111_111_111_000, "14050471"],
			[1_234_567_890_000, "89005924"],
			[2_000_000_000_000, "69279037"],
			[20_000_000_000_000, "65353130"],
		] as const;

		await Promise.all(
			vectors.map(async ([now, expected]) => {
				await expect(
					generateTotp({
						secret,
						now,
						digits: 8,
						period: 30,
						algorithm: "SHA-1",
					}),
				).resolves.toBe(expected);
			}),
		);
	});

	it("supports counterOffset for the next time window", async () => {
		const secret = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ";
		const period = 30;
		const now = 1_111_111_109_000;

		const nextViaOffset = await generateTotp({
			secret,
			now,
			digits: 8,
			period,
			algorithm: "SHA-1",
			counterOffset: 1,
		});
		const nextViaTime = await generateTotp({
			secret,
			now: now + period * 1000,
			digits: 8,
			period,
			algorithm: "SHA-1",
		});

		expect(nextViaOffset).toBe("14050471");
		expect(nextViaOffset).toBe(nextViaTime);
	});

	it("generates current and next RFC 6238 SHA-1 code pairs", async () => {
		const secret = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ";
		await expect(
			generateTotpPair({
				secret,
				now: 1_111_111_109_000,
				digits: 8,
				period: 30,
				algorithm: "SHA-1",
			}),
		).resolves.toEqual({
			current: "07081804",
			next: "14050471",
		});
	});

	it("rolls next code into current across period boundaries", async () => {
		const secret = "JBSWY3DPEHPK3PXP";
		const beforeRollover = await generateTotpPair({
			secret,
			now: 29_999,
			digits: 6,
			period: 30,
			algorithm: "SHA-1",
		});
		const afterRollover = await generateTotpPair({
			secret,
			now: 30_000,
			digits: 6,
			period: 30,
			algorithm: "SHA-1",
		});

		expect(beforeRollover.next).toBe(afterRollover.current);
		expect(afterRollover.next).not.toBe(afterRollover.current);
	});

	it("generates matching next codes for custom period, digits, and algorithms", async () => {
		const secret = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ";
		const now = 1_234_567_890_000;
		const period = 60;

		for (const algorithm of ["SHA-256", "SHA-512"] as const) {
			const pair = await generateTotpPair({
				secret,
				now,
				digits: 6,
				period,
				algorithm,
			});
			const expectedNext = await generateTotp({
				secret,
				now: now + period * 1000,
				digits: 6,
				period,
				algorithm,
			});

			expect(pair.current).toHaveLength(6);
			expect(pair.next).toBe(expectedNext);
		}
	});

	it("parses otpauth TOTP URIs", () => {
		expect(
			parseOtpAuthUri(
				"otpauth://totp/GitHub:dev@example.com?secret=abcd2345&issuer=GitHub&algorithm=SHA256&digits=8&period=60",
			),
		).toEqual({
			issuer: "GitHub",
			account: "dev@example.com",
			secret: "ABCD2345",
			algorithm: "SHA-256",
			digits: 8,
			period: 60,
		});
	});
});
