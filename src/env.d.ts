// `npm run cf-typegen`이 생성하는 cloudflare-env.d.ts(바인딩 타입)와 병합되는
// 수동 시크릿 타입 선언. 값은 wrangler secret(운영) / .dev.vars(로컬)로 주입되며
// wrangler.jsonc의 vars에는 올리지 않는다.
interface CloudflareEnv {
  DATABASE_URL: string; // Neon Postgres 연결 문자열
  BETTER_AUTH_SECRET: string;
  BETTER_AUTH_URL: string;
  TOSS_SECRET_KEY: string; // 토스페이먼츠 빌링키 자동결제 (7.3)
  KAKAO_ALIMTALK_API_KEY: string; // 예약 확정/결제완료 알림톡 (7.3, 12.2)
  CRON_SECRET: string; // /api/cron/* 엔드포인트 보호용
}
