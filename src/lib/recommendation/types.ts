import type { organizations, restaurants } from "@/db/schema";

export type Organization = typeof organizations.$inferSelect;
export type Restaurant = typeof restaurants.$inferSelect;

export interface RestaurantCandidate {
  restaurant: Restaurant;
  daysSinceLastVisit: number | null; // null = 방문 이력 없음 (visitHistory 미존재)
  isMemberOwned: boolean; // memberOwnedStores 태그 (4.7)
}

export interface RankedCandidate {
  restaurant: Restaurant;
  score: number;
  matchReason: string[]; // 추천 카드에 그대로 노출 (4.2) — 숨겨진 가점 금지
  isMemberOwned: boolean;
}
