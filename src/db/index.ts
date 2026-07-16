import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as appSchema from "./schema";
import * as authSchema from "./auth-schema";

// Cloudflare Workers는 TCP 소켓을 지원하지 않으므로 Neon의 HTTP 드라이버를 사용한다.
// nodejs_compat 플래그 하의 OpenNext Cloudflare는 wrangler.jsonc/시크릿 값을
// process.env로도 노출하므로, R2 등 바인딩 객체가 필요 없는 한 여기서 바로 읽어도 된다.
const schema = { ...appSchema, ...authSchema };
const sql = neon(process.env.DATABASE_URL!);

export const db = drizzle(sql, { schema });

export * from "./schema";
export * from "./auth-schema";
