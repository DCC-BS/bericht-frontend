import { formatAddress } from "~/utils/format_adress";

describe("formatAddress", () => {
    it("formats a full address", () => {
        expect(
            formatAddress({
                road: "Marktplatz",
                house_number: "9",
                postcode: "4001",
                city: "Basel",
            }),
        ).toBe("Marktplatz 9, 4001 Basel");
    });

    it("returns an empty string without an address", () => {
        expect(formatAddress(undefined)).toBe("");
    });
});
