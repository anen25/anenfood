// 모임 홈 — 다음 예약 일정, 최근 추천 알림, 미응답자 요약 등의 대시보드.
export default async function OrgDashboardPage({
  params,
}: {
  params: Promise<{ orgId: string }>;
}) {
  const { orgId } = await params;
  return (
    <main className="flex-1 p-8">
      <h1 className="text-xl font-semibold">모임 대시보드</h1>
      <p className="mt-1 text-sm text-neutral-500">orgId: {orgId}</p>
    </main>
  );
}
