// 식당 등록 온보딩 (12.2 ①~⑤) — 등록신청 → 심사대기 → 매장정보 입력
// (수용인원·주차·지역) → 빌링키 등록(최초 1회) → 인증 배지 부여.
export default function RestaurantOnboardingPage() {
  return (
    <main className="flex-1 p-8">
      <h1 className="text-xl font-semibold">식당 등록</h1>
      {/* TODO: restaurants insert, billingKeyId 발급(토스페이먼츠 빌링키, 7.3) */}
    </main>
  );
}
