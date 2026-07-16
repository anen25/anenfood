import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  /* config options here */
};

// `next dev`에서도 wrangler.jsonc에 정의된 바인딩(R2 등)에 접근할 수 있도록 설정.
// 실제 배포는 `npm run deploy` (opennextjs-cloudflare build && deploy)가 담당한다.
initOpenNextCloudflareForDev();

export default nextConfig;
