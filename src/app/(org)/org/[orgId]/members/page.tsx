// 모임원 관리 (5.1) — 총무/재무/회장(옵저버)/일반회원 4역할 체계.
// 초대는 초대코드 기반 (4.8절 하위 초대 원칙).
export default async function OrgMembersPage({
  params,
}: {
  params: Promise<{ orgId: string }>;
}) {
  const { orgId } = await params;
  return (
    <main className="flex-1 p-8">
      <h1 className="text-xl font-semibold">모임원 관리</h1>
      <p className="mt-1 text-sm text-neutral-500">orgId: {orgId}</p>
    </main>
  );
}
