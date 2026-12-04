import { fileURLToPath } from "node:url";
import { varlockVitePlugin } from "@varlock/vite-integration";
import pwaIcons from "./public/icons.json";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: "2024-11-01",
    devtools: { enabled: true },
    extends: [
        ["github:DCC-BS/nuxt-layers/backend_communication", { install: true }],
        ["github:DCC-BS/nuxt-layers/health_check", { install: true }],
        ["github:DCC-BS/nuxt-layers/logger"],
        ["github:DCC-BS/nuxt-layers/feedback-control", { install: true }],
        ["github:DCC-BS/nuxt-layers/dcc-app-config"],
    ],
    routeRules: {
        // Reports live in the browser's IndexedDB, so these pages can only render on the client.
        "/notes/**": { ssr: false },
        "/api/ping": {
            cors: true,
            headers: {
                "Cache-Control": "no-store",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "GET",
                "Access-Control-Allow-Headers":
                    "Origin, Content-Type, Accept, Authorization, X-Requested-With",
                "Access-Control-Allow-Credentials": "true",
            },
        },
    },
    runtimeConfig: {
        apiUrl: process.env.NUXT_API_URL,
        useDummyData: process.env.DUMMY || "",
        feedback: {
            repo: "Feedback",
            repoOwner: "DCC-BS",
            project: "bericht-frontend",
            githubToken: process.env.NUXT_FEEDBACK_GITHUB_TOKEN,
        },
        public: {
            // Override at runtime with NUXT_PUBLIC_USE_FEEDBACK.
            useFeedback: process.env.USE_FEEDBACK !== "false",
            logger: {
                // Override at runtime with NUXT_PUBLIC_LOGGER_LOGLEVEL. Production
                // images default to info, so an unset runtime var is not debug.
                loglevel:
                    process.env.NODE_ENV === "production"
                        ? "info"
                        : process.env.LOG_LEVEL || "debug",
            },
        },
    },
    app: {
        head: {
            titleTemplate: "%s | Berichtgenerator",
            htmlAttrs: {
                lang: "de",
            },
            meta: [
                { charset: "utf-8" },
                {
                    name: "viewport",
                    content: "width=device-width, initial-scale=1",
                },
                {
                    name: "apple-mobile-web-app-title",
                    content: "Berichtgenerator",
                },
                { name: "application-name", content: "Berichtgenerator" },
            ],
        },
    },
    ui: {
        colorMode: false,
    },
    icon: {
        // Bundle specific collections server-side to avoid remote Iconify fetches
        serverBundle: {
            collections: ["lucide"],
        },
    },
    // Disable Bunny Fonts provider to avoid external fetches/errors
    fonts: {
        providers: {
            bunny: false,
        },
    },
    modules: [
        "@nuxt/ui",
        "@nuxtjs/i18n",
        "@dcc-bs/common-ui.bs.js",
        "@dcc-bs/event-system.bs.js",
        "@dcc-bs/dependency-injection.bs.js",
        "@vite-pwa/nuxt",
        "nuxt-viewport",
        "@nuxtjs/leaflet",
    ],
    typescript: {
        strict: true,
        typeCheck: false,
    },
    css: ["~/assets/css/main.css"],
    // localization
    i18n: {
        locales: [
            {
                code: "en",
                name: "English",
                file: "en.json",
            },
            {
                code: "de",
                name: "Deutsch",
                file: "de.json",
            },
        ],
        defaultLocale: "de",
        strategy: "no_prefix",
        detectBrowserLanguage: {
            useCookie: true,
            cookieKey: "i18n_redirected",
            redirectOn: "no prefix",
            alwaysRedirect: false,
        },
    },
    vite: {
        plugins: [
            varlockVitePlugin({
                ssrInjectMode: "resolved-env",
                // Nuxt 4 points vite's root at app/; the schemas live in the project root.
                rootDir: fileURLToPath(new URL(".", import.meta.url)),
            }),
        ],
        optimizeDeps: {
            include: ["pino", "vue-konva", "@dcc-bs/communication.bs.js"],
            exclude: ["@ffmpeg/ffmpeg", "@ffmpeg/util", "@vueuse/core"],
        },
        server: {
            // Allow any host (e.g. ngrok/Tailscale) when developing on a phone;
            // only affects the dev server, never production
            allowedHosts: true,
            headers: {
                "Cross-Origin-Opener-Policy": "same-origin",
                "Cross-Origin-Embedder-Policy": "require-corp",
            },
        },
    },
    pwa: {
        devOptions: {
            enabled: false,
        },
        registerType: "autoUpdate",
        workbox: {
            globPatterns: ["**/*.{js,css,html,png,jpg,jpeg,svg,ico}"],
            globIgnores: ["dev-sw-dist/**/*"],
            // @dcc-bs/common-ui.bs.js >= 2.2 bundles pdf.js (~2.5 MB lazy chunk),
            // which is over workbox's 2 MiB default and fails the build.
            maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
            navigateFallback: "/",
            navigateFallbackDenylist: [/^\/api\/.*/],
            clientsClaim: true,
            skipWaiting: true,
        },
        client: {
            periodicSyncForUpdates: 60 * 10, // 10 minutes
        },
        manifest: {
            name: "Bericht Generator BS",
            short_name: "Bericht Generator BS",
            description: "Bericht Generator BS",
            theme_color: "#000000",
            background_color: "#000000",
            display: "standalone",
            icons: pwaIcons.icons,
        },
    },
    $development: {
        sourcemap: {
            server: false,
            client: true,
        },
    },
});
