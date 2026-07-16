// 모임 단위 레이아웃 — 역할(총무/재무/회장/일반회원, 5.1)에 따라
// 하위 탭(추천/예약/재무/인계) 노출 여부를 여기서 분기한다.
export default function OrgLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-1 flex-col">{children}</div>;
}
