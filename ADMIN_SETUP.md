# 🔐 관리자 페이지 (/admin) 설정

개발자가 `사이트주소/admin` 에서 GitHub로 로그인해 가치를 바꾸는 페이지입니다.
**이 저장소에 쓰기 권한(Collaborator)이 있는 사람만 저장할 수 있습니다.**

처음 한 번만 아래 3단계를 하면 됩니다.

## 1. GitHub OAuth 앱 만들기
1. https://github.com/settings/developers → **OAuth Apps** → **New OAuth App**
2. 입력
   - **Application name**: `NATD Values Admin` (아무거나)
   - **Homepage URL**: `https://noob-attack-tower-defense-values.kimiwon436.workers.dev`
   - **Authorization callback URL**: `https://noob-attack-tower-defense-values.kimiwon436.workers.dev/api/callback`
3. **Register application** → **Client ID** 를 복사
4. **Generate a new client secret** → **Client secret** 을 복사 (한 번만 보여요)

> 나중에 `.dev` 같은 내 도메인을 연결하면 위 두 주소도 그 도메인으로 바꿔 주세요.

## 2. Cloudflare 에 키 넣기
1. Cloudflare 대시보드 → **Workers & Pages** → `noob-attack-tower-defense-values` → **Settings** → **Variables and Secrets**
2. **+ Add** 로 두 개 추가
   - `GITHUB_CLIENT_ID` = 1번의 Client ID (Type: Text)
   - `GITHUB_CLIENT_SECRET` = 1번의 Client secret (Type: **Secret**)
3. **Deploy** 를 누르면 바로 적용돼요.

## 3. 개발자 초대
GitHub 저장소 → **Settings** → **Collaborators** → **Add people** 로 개발자 GitHub 아이디를 초대합니다.
초대를 수락한 사람만 `/admin` 에서 저장할 수 있어요.

## 사용법
1. `사이트주소/admin` 접속 → **GitHub로 로그인**
2. 유닛 / 아이템 / 상자 / 사인 탭에서 값을 고치면 바뀐 줄이 노랗게 표시됨
3. 아래 **저장** → GitHub에 기록되고 1~2분 뒤 사이트에 반영
4. 누가 무엇을 바꿨는지는 저장소의 **Commits** 기록에 남아요

## 안전
- 로그인 토큰은 브라우저 탭을 닫으면 사라집니다 (저장하지 않음).
- Client secret 은 Cloudflare 에만 넣고 다른 곳(코드, 채팅 등)에 올리지 마세요.
- 개발자가 그만두면 Collaborators 에서 빼면 바로 저장이 막혀요.
