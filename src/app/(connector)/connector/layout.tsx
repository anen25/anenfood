// 연결자(영업사원/협회 담당자) 레이아웃 — 위임형 모델(5.2)의 실무 주체.
export default function ConnectorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-1 flex-col">{children}</div>;
}
