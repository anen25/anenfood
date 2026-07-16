// 심사 대기함 — 연결자 폴백 건만 도달해야 한다. 쌓여 있다면 위임 구조
// 점검 신호 (12.4, 5.2, 4.8).
export default function AdminApprovalsPage() {
  return (
    <main className="flex-1 p-8">
      <h1 className="text-xl font-semibold">심사 대기</h1>
      {/* TODO: organizations/restaurants where status = 'pending' &&
          referralConnectorId(위임 대상) is null */}
    </main>
  );
}
