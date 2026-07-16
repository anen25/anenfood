# 모임예약플랫폼

"아는 사람만, 아는 식당만" — 초대·승인 기반 폐쇄형 네트워크 단체 예약·모임 운영 자동화 플랫폼.
기획서: `모임예약플랫폼_기획서_v0.5.docx` 참고.

## 스택

- **Next.js 16** (App Router) — `@opennextjs/cloudflare`로 Cloudflare Workers에 배포
- **Drizzle ORM** + **Neon Postgres** (HTTP 드라이버, `neon-http`)
- **Better Auth** (email/password) — 모임 내부 역할(총무/재무/회장/일반회원)은 별도 도메인 테이블(`organizationMembers`)로 관리
- **Cloudflare R2** — 식당 이미지 저장 (`IMAGES` 바인딩)
- Tailwind CSS 4

## 폴더 구조

```
src/
  app/
    (auth)/          가입 신청서(4.8), 로그인
    (org)/            총무·재무·회장·일반회원 뷰 — 멀티모임 허브(4.5), org/[orgId]/*
    (restaurant)/     식당 사장님 뷰 (12.2)
    (connector)/      연결자(영업사원/협회 담당자) 뷰 (12.3)
    (admin)/          운영자 대시보드 (12.4)
    api/
      auth/[...all]/  Better Auth 핸들러
      webhooks/toss/  토스페이먼츠 자동결제 웹훅 (7.3)
      cron/           T+1 자동청구, D-14/D-7 추천 알림 배치 (CRON_SECRET 헤더로 보호)
  db/
    schema.ts         도메인 스키마 (모임/식당/예약/결제 등)
    auth-schema.ts     Better Auth 코어 테이블 (user/session/account/verification)
    index.ts           Drizzle 클라이언트
  lib/
    auth.ts / auth-client.ts   Better Auth 서버/클라이언트 설정
    recommendation/            추천 로직 — 필터(절대 공정) → 정렬(의도적 가점) 2단계 (1.4절)
    payments/toss.ts           토스페이먼츠 빌링키 발급/청구
    r2.ts                      R2 이미지 버킷 접근
```

## 시작하기

```bash
npm install
cp .env.example .env   # 값 채우기 (Neon DATABASE_URL 등)
npm run db:generate     # 마이그레이션 생성
npm run db:migrate      # Neon에 적용
npm run dev
```

## Cloudflare 배포

```bash
npm run cf-typegen   # wrangler.jsonc 바인딩 타입 생성 (cloudflare-env.d.ts)
npm run preview       # 로컬에서 Workers 런타임으로 미리보기
npm run deploy         # 배포
```

시크릿(`DATABASE_URL`, `BETTER_AUTH_SECRET`, `TOSS_SECRET_KEY` 등)은 `wrangler secret put <NAME>`으로 등록한다. `wrangler.jsonc`의 `vars`에는 비밀이 아닌 값만 둔다.

## 다음 단계

각 route의 `TODO` 주석과 `src/lib/recommendation`의 "예산 적합도" 항목(스키마에 가격대 필드 없음)부터 채워나가면 된다.
