// 모임 프로필 상세 (4.1) — 인원·지역 필수, 예산·편의시설·반복일정은 선택.
// 승인(status="approved") 이후에만 접근 가능해야 한다 (4.8).
export default function OrgProfilePage() {
  return (
    <main className="flex-1 p-8">
      <h1 className="text-xl font-semibold">모임 프로필</h1>
      {/* TODO: organizations 테이블 headcountMin/Max, region, budgetRange,
          requiredAmenities, recurrenceRule 편집 폼 */}
    </main>
  );
}
