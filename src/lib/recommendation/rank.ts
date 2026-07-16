import type { RankedCandidate, RestaurantCandidate } from "./types";

const MEMBER_OWNED_BONUS = 20; // 1.4절 "유일한 의도적 가점"

// 2단계 정렬 (1.4절 "의도적 가점 허용") — filterCandidates를 통과한 후보 안에서만 동작한다.
// 광고비·협력사 친밀도는 절대 반영하지 않는다 (1.4절 "절대 배제 요소").
export function rankCandidates(
  candidates: RestaurantCandidate[]
): RankedCandidate[] {
  return candidates
    .map(({ restaurant, daysSinceLastVisit, isMemberOwned }) => {
      const matchReason: string[] = [];
      let score = restaurant.trustScore ?? 0; // 식당 신뢰도(노쇼·성사율)

      if (daysSinceLastVisit === null) {
        score += 15;
        matchReason.push("방문 이력 없음");
      } else {
        score += Math.min(daysSinceLastVisit, 365) / 10;
        matchReason.push("최근 3개월 미방문");
      }

      if (restaurant.hasParking) {
        matchReason.push("주차 가능");
      }

      // TODO: 예산 적합도 — restaurants 테이블에 가격대 필드가 아직 없어
      // organizations.budgetRange와 비교할 데이터가 없다. 스키마 확장 필요.

      if (isMemberOwned) {
        score += MEMBER_OWNED_BONUS;
        matchReason.push("회원사 운영"); // 숨기지 않고 항상 노출 (1.4)
      }

      return { restaurant, score, matchReason, isMemberOwned };
    })
    .sort((a, b) => b.score - a.score);
}
