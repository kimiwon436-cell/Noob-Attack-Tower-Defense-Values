// GET /api/callback → GitHub 코드를 토큰으로 바꿔 관리자 창에 전달
// Cloudflare Pages 환경 변수 GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET 필요
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookie = request.headers.get("Cookie") || "";
  const saved = (cookie.match(/(?:^|;\s*)oauth_state=([^;]+)/) || [])[1];

  const page = (payload) => new Response(
    `<!DOCTYPE html><meta charset="utf-8"><body style="font-family:sans-serif;background:#0b0d14;color:#fff">로그인 처리 중…<script>
      (function(){
        var data = ${JSON.stringify(JSON.stringify(payload))};
        if (window.opener) { window.opener.postMessage(JSON.parse(data), ${JSON.stringify(url.origin)}); window.close(); }
        else { document.body.textContent = "이 창을 닫고 관리자 페이지에서 다시 시도해 주세요."; }
      })();
    </script></body>`,
    { headers: { "Content-Type": "text/html; charset=utf-8", "Set-Cookie": "oauth_state=; Path=/api; Max-Age=0" } }
  );

  if (!code || !state || state !== saved) return page({ type: "ntd-auth", error: "로그인 확인에 실패했어요. 다시 시도해 주세요." });

  const res = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: `${url.origin}/api/callback`,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!data.access_token) return page({ type: "ntd-auth", error: data.error_description || "토큰을 받지 못했어요." });
  return page({ type: "ntd-auth", token: data.access_token });
}
