import type { Organization, RestaurantCandidate } from "./types";

const RECENT_VISIT_EXCLUSION_DAYS = 90;

// 1단계 필터 (1.4절 "절대 공정") — 조건 미충족 시 예외 없이 후보에서 제외한다.
// 회원사 매장이어도 이 단계를 통과하지 못하면 노출되지 않는다 (4.7).
export function filterCandidates(
  org: Organization,
  candidates: RestaurantCandidate[]
): RestaurantCandidate[] {
  return candidates.filter(({ restaurant, daysSinceLastVisit }) => {
    if (restaurant.status !== "approved") return false;

    if (
      org.headcountMax != null &&
      restaurant.capacityMax != null &&
      restaurant.capacityMax < org.headcountMax
    ) {
      return false;
    }

    if (org.region && restaurant.region && org.region !== restaurant.region) {
      return false;
    }

    const requiredAmenities = org.requiredAmenities ?? [];
    if (requiredAmenities.includes("주차장") && !restaurant.hasParking) {
      return false;
    }

    // 최근 3개월(90일) 이내 방문한 식당은 후보에서 자동 제외 (4.1)
    if (
      daysSinceLastVisit !== null &&
      daysSinceLastVisit < RECENT_VISIT_EXCLUSION_DAYS
    ) {
      return false;
    }

    return true;
  });
}
