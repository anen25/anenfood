import { getCloudflareContext } from "@opennextjs/cloudflare";

// 식당 이미지 저장소 (schema.ts restaurants.imageKey). R2는 바인딩 객체이므로
// process.env가 아닌 getCloudflareContext()로만 접근 가능하다 (wrangler.jsonc r2_buckets).
export async function getImagesBucket() {
  const { env } = await getCloudflareContext({ async: true });
  return env.IMAGES;
}
