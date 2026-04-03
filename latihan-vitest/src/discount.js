export function getDiscount(price) {
  if (price >= 100000) return price * 0.1
  if (price >= 50000) return price * 0.05
  return 0
}