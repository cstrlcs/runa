import { githubAdapter } from "@cms/server/adapters/github";
import Bun from "bun";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const adapter = githubAdapter({
  token: process.env.GITHUB_TOKEN,
  owner: "cstrlcs",
  repo: "teste-cms",
  path: "data.json",
  branch: "main",
});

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
