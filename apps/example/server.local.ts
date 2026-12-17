import { localAdapter } from "@cms/server/adapters/local";
import Bun from "bun";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const adapter = localAdapter(`${import.meta.dir}/data.json`);

const server = Bun.serve({
  port: 3001,
  routes: {
    "/api/save": {
      OPTIONS: () => new Response(null, { headers: CORS }),
      POST: async (req) => {
        await adapter.save((await req.json()) as Record<string, string>);

        return Response.json({ ok: true }, { headers: CORS });
      },
    },
  },
});

console.log(`[cms/server] → http://localhost:${server.port}`);
