// 예약 상세 — 자동 공지문 생성·복사, "복귀 확인" 버튼(자동전환 배제),
// 참석 여부 집계, 미응답자 리스트업 (4.4).
export default async function ReservationDetailPage({
  params,
}: {
  params: Promise<{ orgId: string; reservationId: string }>;
}) {
  const { orgId, reservationId } = await params;
  return (
    <main className="flex-1 p-8">
      <h1 className="text-xl font-semibold">예약 상세</h1>
      <p className="mt-1 text-sm text-neutral-500">
        orgId: {orgId} / reservationId: {reservationId}
      </p>
      {/* TODO: notices.content 표시 + 복사하기, returnConfirmedAt 버튼,
          attendanceResponses 집계 */}
    </main>
  );
}
