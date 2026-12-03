const MAX_STARS = 5;

export function calcRate(rate: number): {
  fullStars: number;
  halfStar: boolean;
  emptyStars: number;
} {
  const safeRate = Number.isFinite(rate) ? Math.min(MAX_STARS, Math.max(0, rate)) : 0;
  const roundedRate = Math.round(safeRate * 2) / 2;
  const fullStars = Math.floor(roundedRate);
  const halfStar = roundedRate - fullStars === 0.5;

  return {
    fullStars,
    halfStar,
    emptyStars: MAX_STARS - fullStars - Number(halfStar),
  };
}
