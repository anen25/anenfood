// D-14/D-7 선제적 추천 알림 배치 (4.2) — 반복 일정(recurrenceRule)이 있는
// 모임을 대상으로 recommendationRequests를 생성하고 추천 로직(src/lib/recommendation)을 돌린다.
export async function POST(request: Request) {
  const secret = request.headers.get("x-cron-secret");
  if (!secret || secret !== process.env.CRON_SECRET) {
    return new Response("unauthorized", { status: 401 });
  }
  // TODO: recurrenceRule 파싱 → D-14/D-7 대상 모임 조회 → filterCandidates/rankCandidates 실행
  return Response.json({ requestsCreated: 0 });
}
