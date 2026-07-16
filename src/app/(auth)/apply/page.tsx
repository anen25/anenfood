// 가입 신청서 (4.8, 12.1 ①) — 모임명·인원대·지역·소개 경로만 입력.
// 승인 전에는 상세 조건(예산·편의시설·반복일정)을 요구하지 않는다.
export default function ApplyPage() {
  return (
    <main className="mx-auto w-full max-w-md flex-1 p-8">
      <h1 className="text-xl font-semibold">가입 신청서</h1>
      <p className="mt-1 text-sm text-neutral-500">
        모임명, 대략적 인원대, 활동지역, 소개 경로만 입력하면 됩니다. 신청서는
        소개 경로에 따라 연결자·협회에 자동 위임되며, 없으면 운영자가
        검토합니다.
      </p>
      {/* TODO: 모임명 / headcountRange / region / referralConnectorId 입력 폼 */}
    </main>
  );
}
