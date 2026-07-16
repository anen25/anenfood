// 식당 사장님 레이아웃 — 정상 경로는 최초 가입(등록~빌링키) 이후 앱
// 재접속이 거의 필요 없도록 설계한다 (12.2절, 알림톡 중심 운영).
export default function RestaurantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-1 flex-col">{children}</div>;
}
