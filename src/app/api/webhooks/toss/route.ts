// 토스페이먼츠 자동결제(빌링키) 웹훅 — 결제 성공/실패 통지 수신 (7.3, 7.5).
// 실패 시 익일 1회 재시도 + 유예기간(7일) 로직은 restaurantBilling.status/retryCount로 추적.
export async function POST(request: Request) {
  const payload = await request.json();
  // TODO: 서명 검증 후 restaurantBilling.status 갱신, 실패 시 재시도 큐 등록
  console.log("toss webhook", payload);
  return new Response(null, { status: 200 });
}
