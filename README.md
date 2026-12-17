# PT Shop (pt-shop-cloudflare)

PT샵, 필라테스샵, 예약 전용 헤어샵용 회원·예약 솔루션 프론트입니다.
Cloudflare Workers에 배포할 수 있도록 OpenNext(`@opennextjs/cloudflare`)로
구성했고, 개발 구조는 `waste-home-cloudflare`와 같습니다.

기능 범위, 강사 달력 권한, 바로빌 연동 지점은 [docs/설계.md](docs/설계.md)에 있습니다.

## 기술 스택

- Next.js 15 (App Router) + TypeScript
- OpenNext Cloudflare adapter → Workers + Assets
- CSS Modules + 전역 디자인 토큰 — Tailwind 미사용
- axios

## 시작하기

```bash
nvm use
npm install
cp .env.example .env.local
npm run dev
```

개발은 `next dev`(Node)입니다. Workers 런타임 검증은 `npm run preview`.

### 환경 변수

| 변수 | 설명 | 기본값 |
| --- | --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | 백엔드 API base URL | `http://localhost:8080` |
| `NEXT_PUBLIC_SITE_URL` | 사이트 절대 URL (메타데이터/사이트맵/robots) | `http://localhost:3000` |

프로덕션 빌드 값은 `.env.production` (또는 Workers Builds 환경 변수)에 둡니다.
`NEXT_PUBLIC_*`는 빌드 시 번들에 인라인됩니다.

## 스크립트

```bash
npm run dev        # Next 개발 서버 (turbopack)
npm run build      # next build (OpenNext가 내부 호출)
npm run preview    # OpenNext 빌드 + 로컬 Workers 미리보기
npm run deploy     # OpenNext 빌드 + Cloudflare Workers 배포
npm run upload     # 버전 업로드(즉시 트래픽 전환 없음)
npm run cf-typegen # CloudflareEnv 타입 생성
npm run lint
```

## 요구사항

- Node.js **≥ 22.12** (wrangler 4.x / OpenNext). `.nvmrc` 참고: `nvm use`

## Cloudflare 배포

### 로컬

```bash
npm run deploy
```

### Workers Builds (Git 연동) — 필수 설정

대시보드 기본값(`npx wrangler deploy`만)은 OpenNext 빌드가 없어
`Could not find compiled Open Next config` 로 실패합니다.

| 항목 | 값 |
| --- | --- |
| **Build command** | `npx opennextjs-cloudflare build` |
| **Deploy command** | `npx opennextjs-cloudflare deploy` |

한 줄로만 쓸 경우 Deploy command를 `npm run deploy` 로 두고 Build는 비워도 됩니다.

Build variables에 `NEXT_PUBLIC_*` 를 넣거나, 저장소의 `.env.production` 을 사용하세요.

- Worker 이름: `pt-shop-cloudflare`
- 라우트: `pt-shop.o2oz.net/*`, `ptshop.o2oz.net/*` (`wrangler.toml`)

## 폴더 구조

```
src/app          App Router 페이지, layout, 전역 스타일
src/components   헤더·푸터 등 공통 UI
src/lib          API 클라이언트, 인증 토큰, 설정, 공통 타입
src/content      정적 카피·안내 데이터
public           정적 파일, _headers
```

추가 파일:

- `wrangler.toml` — Workers 배포 설정
- `open-next.config.ts` — OpenNext Cloudflare 설정
- `public/_headers` — `/_next/static` 캐시

## API 연동

`src/lib/api.ts`가 `{ success, data, message }` `ApiResponse`를 언래핑합니다.
회원 API(`/api/v1/shop/member/`) 요청에만 `shop_member_token` Bearer를 붙입니다.
