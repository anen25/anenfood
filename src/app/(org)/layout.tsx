// 멀티모임 허브 (4.5) — 로그인한 총무/재무가 관리하는 모든 모임을
// 한 화면에서 전환할 수 있어야 한다는 원칙을 반영한 상위 레이아웃.
export default function OrgHubLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-1 flex-col">{children}</div>;
}
