// 신규 파트너 온보딩 (12.4) — 운영자가 직접 개입하는 유일한 정기 업무.
// 파트너 계정 최초 생성 → 관리자 권한 부여 → 이후 연결자 자율 온보딩(12.3)으로 이관.
export default function AdminNewPartnerPage() {
  return (
    <main className="flex-1 p-8">
      <h1 className="text-xl font-semibold">신규 파트너 온보딩</h1>
      {/* TODO: partners insert (type: 협력사|협회), adminUserProfileId 지정 */}
    </main>
  );
}
