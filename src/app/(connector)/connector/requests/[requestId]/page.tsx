// 추천 요청 상세 — 후보 큐레이션 제출, 식당과의 예약 확정 처리(전화·카톡
// 등 오프라인 채널 병행 가능), 확정 상태 입력 시 총무·식당에 자동 알림 (12.3 ⑤~⑦).
export default async function ConnectorRequestDetailPage({
  params,
}: {
  params: Promise<{ requestId: string }>;
}) {
  const { requestId } = await params;
  return (
    <main className="flex-1 p-8">
      <h1 className="text-xl font-semibold">추천 요청 상세</h1>
      <p className="mt-1 text-sm text-neutral-500">requestId: {requestId}</p>
    </main>
  );
}
