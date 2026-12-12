// 비밀번호 로그인 + 저장 (GitHub 계정 없는 개발자용)
// 필요한 환경 변수 (Cloudflare, 모두 Secret):
//   ADMIN_PASSWORD  관리자 비밀번호
//   GITHUB_TOKEN    data.json 을 저장할 GitHub 토큰 (이 저장소 Contents: Read and write)
//   SESSION_SECRET  로그인 세션 서명용 아무 긴 문자열
const REPO = "kimiwon436-cell/Noob-Attack-Tower-Defense-Values";
const BRANCH = "main";
const FILE = "data.json";
const SESSION_HOURS = 8;

const enc = new TextEncoder();
const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json" } });

async function hmac(secret, msg) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(msg));
  return btoa(String.fromCharCode(...new Uint8Array(sig))).replace(/=+$/, "");
}
function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
async function makeSession(env) {
  const exp = Date.now() + SESSION_HOURS * 3600e3;
  return `${exp}.${await hmac(env.SESSION_SECRET, "ntd:" + exp)}`;
}
async function checkSession(env, request) {
  const t = (request.headers.get("Authorization") || "").replace(/^Bearer /, "");
  const [exp, sig] = t.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, await hmac(env.SESSION_SECRET, "ntd:" + exp));
}
const gh = (env, path, opt = {}) => fetch("https://api.github.com" + path, {
  ...opt,
  headers: { Accept: "application/vnd.github+json", Authorization: "Bearer " + env.GITHUB_TOKEN, "User-Agent": "ntd-values-admin", ...(opt.headers || {}) },
});

// 로그인 시도 제한 (같은 서버 인스턴스 안에서)
const fails = new Map();

export async function handlePw(request, env, op) {
  if (!env.ADMIN_PASSWORD || !env.GITHUB_TOKEN || !env.SESSION_SECRET)
    return json({ error: "비밀번호 로그인이 아직 설정되지 않았어요 (ADMIN_PASSWORD / GITHUB_TOKEN / SESSION_SECRET)." }, 500);

  if (op === "login" && request.method === "POST") {
    const ip = request.headers.get("CF-Connecting-IP") || "?";
    const f = fails.get(ip) || { n: 0, t: 0 };
    if (f.n >= 5 && Date.now() - f.t < 10 * 60e3) return json({ error: "너무 많이 틀렸어요. 10분 뒤 다시 시도해 주세요." }, 429);
    const body = await request.json().catch(() => ({}));
    if (!safeEqual(String(body.password || ""), env.ADMIN_PASSWORD)) {
      fails.set(ip, { n: f.n + 1, t: Date.now() });
      return json({ error: "비밀번호가 틀렸어요." }, 401);
    }
    fails.delete(ip);
    return json({ session: await makeSession(env) });
  }

  if (!(await checkSession(env, request))) return json({ error: "로그인이 만료됐어요. 다시 로그인해 주세요." }, 401);

  if (op === "load" && request.method === "GET") {
    const r = await gh(env, `/repos/${REPO}/contents/${FILE}?ref=${BRANCH}&t=${Date.now()}`);
    const j = await r.json();
    if (!r.ok) return json({ error: j.message || "불러오기 실패" }, r.status);
    return json({ sha: j.sha, content: j.content });
  }

  if (op === "save" && request.method === "POST") {
    const b = await request.json().catch(() => null);
    if (!b || typeof b.content !== "string" || typeof b.sha !== "string") return json({ error: "잘못된 요청" }, 400);
    try { JSON.parse(decodeURIComponent(escape(atob(b.content)))); } catch { return json({ error: "data.json 형식이 깨졌어요." }, 400); }
    const msg = String(b.message || "Update values").slice(0, 4000) + "\n\nEdited with admin password via /admin";
    const r = await gh(env, `/repos/${REPO}/contents/${FILE}`, {
      method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg, content: b.content, sha: b.sha, branch: BRANCH }),
    });
    const j = await r.json();
    if (!r.ok) return json({ error: j.message || "저장 실패" }, r.status);
    return json({ sha: j.content.sha });
  }

  return json({ error: "알 수 없는 요청" }, 404);
}
