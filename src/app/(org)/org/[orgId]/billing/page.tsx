// 재무보고 (4.4, 7장) — 재무 역할 전용. T+1 자동 생성되는 참석 기반
// 재무보고를 조회/다운로드한다. 모임(총무)은 결제를 전혀 하지 않는다 (7장).
export default async function OrgBillingPage({
  params,
}: {
  params: Promise<{ orgId: string }>;
}) {
  const { orgId } = await params;
  return (
    <main className="flex-1 p-8">
      <h1 className="text-xl font-semibold">재무보고</h1>
      <p className="mt-1 text-sm text-neutral-500">orgId: {orgId}</p>
    </main>
  );
}
