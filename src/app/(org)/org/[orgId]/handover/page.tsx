// 총무 인계 (6장) — 임기 종료 3~4주 전 알림, 후임자 코드 발급,
// 신·구 총무 동시 접근 가능한 2주 과도기(handovers 테이블).
export default async function HandoverPage({
  params,
}: {
  params: Promise<{ orgId: string }>;
}) {
  const { orgId } = await params;
  return (
    <main className="flex-1 p-8">
      <h1 className="text-xl font-semibold">총무 인계</h1>
      <p className="mt-1 text-sm text-neutral-500">orgId: {orgId}</p>
    </main>
  );
}
