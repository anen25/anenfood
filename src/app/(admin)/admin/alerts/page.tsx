// 이상징후 알림 — 결제 미납, 신뢰점수 급락, 인계 분쟁 등.
// 조치(경고·노출제외·계정정지)는 adminActions 테이블에 기록 (12.4, 5.2).
export default function AdminAlertsPage() {
  return (
    <main className="flex-1 p-8">
      <h1 className="text-xl font-semibold">이상징후</h1>
    </main>
  );
}
