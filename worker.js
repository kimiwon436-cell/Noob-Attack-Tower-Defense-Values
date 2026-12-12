// Cloudflare Workers 진입점: /api/* 는 로그인 처리, 나머지는 정적 파일
import { onRequestGet as auth } from "./functions/api/auth.js";
import { onRequestGet as callback } from "./functions/api/callback.js";
import { handlePw } from "./functions/api/pw.js";

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (request.method === "GET" && pathname === "/api/auth") return auth({ request, env });
    if (request.method === "GET" && pathname === "/api/callback") return callback({ request, env });
    const m = pathname.match(/^\/api\/pw\/(login|load|save)$/);
    if (m) return handlePw(request, env, m[1]);
    return env.ASSETS.fetch(request);
  },
};
