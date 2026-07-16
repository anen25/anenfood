// 예약 요청·확정 목록 (4.3) — 총무가 후보 선택 후 연결자에게 요청,
// 연결자 확정 상태를 실시간으로 확인한다.
export default async function ReservationsPage({
  params,
}: {
  params: Promise<{ orgId: string }>;
}) {
  const { orgId } = await params;
  return (
    <main className="flex-1 p-8">
      <h1 className="text-xl font-semibold">예약</h1>
      <p className="mt-1 text-sm text-neutral-500">orgId: {orgId}</p>
    </main>
  );
}
