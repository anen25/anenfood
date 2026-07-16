// T+1 자동청구 배치 (7.3) — 예약일 익일 도래한 reservations를 찾아
// restaurantBilling(status='pending')을 확정 인원 × 1,000원으로 청구한다.
// 트리거: wrangler.jsonc의 triggers.crons에 스케줄 등록 후, OpenNext Cloudflare의
// scheduled 핸들러(또는 외부 크론이 CRON_SECRET 헤더로 이 엔드포인트를 호출)로 연결.
export async function POST(request: Request) {
  const secret = request.headers.get("x-cron-secret");
  if (!secret || secret !== process.env.CRON_SECRET) {
    return new Response("unauthorized", { status: 401 });
  }
  // TODO: scheduledChargeAt <= now && status = 'pending' 인 restaurantBilling 조회 후
  // 토스페이먼츠 빌링키로 청구, 실패 시 retryCount 증가 (7.5)
  return Response.json({ charged: 0 });
}
