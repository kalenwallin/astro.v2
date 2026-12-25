import { defineConfig } from "astro/config";

import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
    output: "server",
    adapter: vercel({
        // Pick up new posts from Portfolio.v3 every 5 minutes
        isr: { expiration: 60 * 5 },
    }),
});
