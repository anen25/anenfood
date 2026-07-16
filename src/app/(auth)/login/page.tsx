// 로그인 — Better Auth emailAndPassword (src/lib/auth.ts).
// 총무·식당·연결자·관리자 4개 역할은 로그인 이후 organizationMembers/connectors
// 등 도메인 테이블 조회로 판별한다 (better-auth 자체는 역할을 모른다).
export default function LoginPage() {
  return (
    <main className="mx-auto w-full max-w-sm flex-1 p-8">
      <h1 className="text-xl font-semibold">로그인</h1>
      {/* TODO: authClient.signIn.email(...) 연동 */}
    </main>
  );
}
