import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

/**
 * Vitest configuration for unit tests of framework-agnostic code
 */
export default defineConfig({
    test: {
        globals: true,
        environment: "happy-dom",
        // Node 25+ ships its own global localStorage (undefined without
        // --localstorage-file), which shadows happy-dom's implementation.
        execArgv: ["--no-experimental-webstorage"],
        include: ["tests/**/*.test.ts"],
        coverage: {
            provider: "v8",
            reporter: ["text", "json", "html"],
            exclude: ["node_modules/", ".nuxt/", "tests/"],
        },
    },
    resolve: {
        alias: {
            // Nuxt 4's srcDir aliases. `~~` is the project root, `~` the app
            // directory — ordered longest first so `~~/...` is not swallowed.
            "~~": fileURLToPath(new URL("./", import.meta.url)),
            "~": fileURLToPath(new URL("./app", import.meta.url)),
            "#shared": fileURLToPath(new URL("./shared", import.meta.url)),
        },
    },
});
