// 추천 후보 (4.2) — D-14/D-7 자동 추천 3~5곳. 근거(matchReason)와
// 회원사 운영 태그(isMemberOwned)를 카드에 항상 노출해야 한다 (1.4 공정성 원칙).
export default async function RecommendationsPage({
  params,
}: {
  params: Promise<{ orgId: string }>;
}) {
  const { orgId } = await params;
  return (
    <main className="flex-1 p-8">
      <h1 className="text-xl font-semibold">추천 후보</h1>
      <p className="mt-1 text-sm text-neutral-500">orgId: {orgId}</p>
      {/* TODO: recommendationCandidates rank 순 렌더, "다른 후보 요청" 액션 */}
    </main>
  );
}
