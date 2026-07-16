import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/db";
import * as schema from "@/db/schema";

// user/session/account/verification 테이블은 이 설정을 기준으로
// `npm run auth:generate`(better-auth CLI)가 src/db/auth-schema.ts에 생성한다.
// 모임·역할(총무/재무/회장/일반회원) 등 도메인 모델은 better-auth가 아닌
// schema.ts의 organizations/organizationMembers가 담당한다 (5.1절).
export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  emailAndPassword: {
    enabled: true,
  },
  // 하위 초대(모임원, 협력사 영업사원)는 초대코드 기반으로 별도 처리 (4.8, 5.2)
  // — 여기에는 최상위 계정 인증만 둔다.
});
