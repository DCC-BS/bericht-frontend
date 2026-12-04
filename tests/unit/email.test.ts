import { sanitizeFilename } from "~/utils/email";

describe("sanitizeFilename", () => {
    it("removes characters that are invalid in file names", () => {
        expect(sanitizeFilename('Bericht: A/B <test> "x"?')).toBe(
            "Bericht AB test x",
        );
    });

    it("strips leading and trailing dots and collapses whitespace", () => {
        expect(sanitizeFilename("..my   report..")).toBe("my report");
    });

    it("falls back to 'untitled' when nothing is left", () => {
        expect(sanitizeFilename("<>:?")).toBe("untitled");
    });
});
