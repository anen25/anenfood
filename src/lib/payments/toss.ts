// 토스페이먼츠 자동결제(빌링키) 연동 (7.3, 7.6) — 식당 대상 일반 가맹점 결제.
// 모임(총무)은 결제를 전혀 하지 않으며, 이 클라이언트는 식당의 빌링키로만 청구한다.
const TOSS_API_BASE = "https://api.tosspayments.com/v1";

function authHeader() {
  const encoded = btoa(`${process.env.TOSS_SECRET_KEY}:`);
  return { Authorization: `Basic ${encoded}` };
}

// 식당 최초 등록 시 카드/계좌를 빌링키로 발급 (12.2 ④)
export async function issueBillingKey(params: {
  customerKey: string;
  authKey: string;
}) {
  const res = await fetch(`${TOSS_API_BASE}/billing/authorizations/issue`, {
    method: "POST",
    headers: { ...authHeader(), "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  if (!res.ok) throw new Error(`토스페이먼츠 빌링키 발급 실패: ${res.status}`);
  return res.json();
}

// 예약일 익일(T+1) 확정 인원 × 1,000원 자동 청구 (7.2, 7.3)
export async function chargeBillingKey(params: {
  billingKey: string;
  customerKey: string;
  amount: number;
  orderId: string;
  orderName: string;
}) {
  const res = await fetch(
    `${TOSS_API_BASE}/billing/${params.billingKey}`,
    {
      method: "POST",
      headers: { ...authHeader(), "Content-Type": "application/json" },
      body: JSON.stringify({
        customerKey: params.customerKey,
        amount: params.amount,
        orderId: params.orderId,
        orderName: params.orderName,
      }),
    }
  );
  if (!res.ok) throw new Error(`토스페이먼츠 자동결제 실패: ${res.status}`);
  return res.json();
}
