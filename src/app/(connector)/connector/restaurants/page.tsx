// 거래처 식당 초대·관리 (12.3 ②③) — 등록 대행이 아닌 초대만 수행.
// 미완료 초대는 7일 후 리마인드, 이후 만료 표시.
export default function ConnectorRestaurantsPage() {
  return (
    <main className="flex-1 p-8">
      <h1 className="text-xl font-semibold">거래처 식당</h1>
      {/* TODO: restaurants where invitedByConnectorId = me */}
    </main>
  );
}
