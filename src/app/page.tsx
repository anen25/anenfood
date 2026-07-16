import Link from "next/link";

// 랜딩 — 폐쇄형 회원제 원칙(1.3)상 공개 검색 가입을 지원하지 않음.
// 진입점은 가입 신청서(4.8) 또는 기존 계정 로그인뿐이다.
export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8 text-center">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">모임예약플랫폼</h1>
        <p className="text-sm text-neutral-500">
          &ldquo;아는 사람만, 아는 식당만&rdquo; — 폐쇄형 네트워크 기반 단체
          예약·모임 운영 자동화
        </p>
      </div>
      <div className="flex gap-3">
        <Link
          href="/apply"
          className="rounded-md bg-neutral-900 px-4 py-2 text-sm text-white dark:bg-white dark:text-neutral-900"
        >
          가입 신청서 작성
        </Link>
        <Link href="/login" className="rounded-md border px-4 py-2 text-sm">
          로그인
        </Link>
      </div>
    </main>
  );
}
