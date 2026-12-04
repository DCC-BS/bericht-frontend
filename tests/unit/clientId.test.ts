describe("getClientId", () => {
    beforeEach(() => {
        localStorage.clear();
        vi.resetModules();
    });

    it("creates a client id once and persists it", async () => {
        const { getClientId } = await import("~/utils/clientId");

        const first = getClientId();

        expect(first).toMatch(/^[0-9a-f-]{36}$/);
        expect(getClientId()).toBe(first);
        expect(localStorage.getItem("bericht_client_id")).toBe(first);
    });

    it("reuses an existing client id and sends it as header", async () => {
        localStorage.setItem("bericht_client_id", "existing-id");
        const { apiHeaders } = await import("~/utils/clientId");

        expect(apiHeaders()).toEqual({ "X-Client-Id": "existing-id" });
    });
});
