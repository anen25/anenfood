// 운영자 레이아웃 — 위임형 모델(5.2)이 정상 작동하는 한 예외 감시와
// 신규 최상위 파트너 온보딩 두 가지 목적으로만 쓰인다 (12.4).
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-1 flex-col">{children}</div>;
}
