// 추천 요청 큐레이션 (12.3 ④⑤) — 정기 D-14/D-7 또는 프라이빗 소수인원
// 요청에 대해 조건 맞는 3~5곳을 선택해 총무에게 전송.
export default function ConnectorRequestsPage() {
  return (
    <main className="flex-1 p-8">
      <h1 className="text-xl font-semibold">추천 요청</h1>
      {/* TODO: recommendationRequests where connectorId = me, 큐레이션 마감 표시 */}
    </main>
  );
}
