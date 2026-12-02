// @vitest-environment jsdom

import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { tokenStorageKey } from "../lib/tokenAccounts";
import * as totp from "../lib/totp";
import { useTokenVault } from "./useTokenVault";

const testAccount = {
	id: "acc-1",
	issuer: "GitHub",
	account: "dev@example.com",
	secret: "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ",
	period: 30,
	digits: 6,
	algorithm: "SHA-1" as const,
	createdAt: 1_700_000_000_000,
};

describe("useTokenVault", () => {
	let writeTextMock: ReturnType<typeof vi.fn<(text: string) => Promise<void>>>;

	beforeEach(() => {
		window.localStorage.clear();
		window.localStorage.setItem(tokenStorageKey, JSON.stringify([testAccount]));
		writeTextMock = vi
			.fn<(text: string) => Promise<void>>()
			.mockResolvedValue();
		Object.defineProperty(navigator, "clipboard", {
			value: { writeText: writeTextMock },
			configurable: true,
		});
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	it("generates current and next codes and copies each independently", async () => {
		vi.spyOn(totp, "generateTotpPair").mockResolvedValue({
			current: "123456",
			next: "654321",
		});

		const { result } = renderHook(() => useTokenVault());

		await waitFor(() => {
			expect(result.current.selectedCode).toBe("123456");
			expect(result.current.selectedNextCode).toBe("654321");
		});

		await act(async () => {
			await result.current.copyCode(testAccount, "next");
		});

		expect(writeTextMock).toHaveBeenCalledWith("654321");
		expect(result.current.copiedCode).toEqual({
			accountId: "acc-1",
			kind: "next",
		});
		expect(result.current.message).toBe("GitHub next code copied.");

		await act(async () => {
			await result.current.copyCode(testAccount, "current");
		});

		expect(writeTextMock).toHaveBeenLastCalledWith("123456");
		expect(result.current.copiedCode).toEqual({
			accountId: "acc-1",
			kind: "current",
		});
		expect(result.current.message).toBe("GitHub code copied.");
	});

	it("varies repeated identical copy messages for screen reader announcements", async () => {
		vi.spyOn(totp, "generateTotpPair").mockResolvedValue({
			current: "123456",
			next: "654321",
		});

		const { result } = renderHook(() => useTokenVault());

		await waitFor(() => {
			expect(result.current.selectedNextCode).toBe("654321");
		});

		await act(async () => {
			await result.current.copyCode(testAccount, "next");
		});
		expect(result.current.message).toBe("GitHub next code copied.");

		await act(async () => {
			await result.current.copyCode(testAccount, "next");
		});
		expect(result.current.message).toBe("GitHub next code copied.\u00A0");
	});
});
