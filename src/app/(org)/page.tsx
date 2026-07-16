// 홈 (멀티모임 허브, 12.1 핵심 반복 사이클) — 관리 중인 모임 탭 전환,
// 처리할 일 요약, 개인 성과·재무보고 바로가기.
export default function OrgHomePage() {
  return (
    <main className="flex-1 p-8">
      <h1 className="text-xl font-semibold">내 모임</h1>
      <p className="mt-1 text-sm text-neutral-500">
        관리 중인 모임이 여기 리스트로 표시됩니다. 모임을 선택하면
        /org/[orgId]로 이동합니다.
      </p>
      {/* TODO: organizationMembers where userProfileId = me 조회, 모임 카드 목록 */}
    </main>
  );
}
