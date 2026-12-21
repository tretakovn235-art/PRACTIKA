export const API_BASE_URL = 'http://localhost:3333';

export function getActualPrice(item) {
  if (item && item.discont_price !== null && item.discont_price !== undefined) {
    return Number(item.discont_price);
  }
  return Number(item?.price || 0);
}

export function getDiscountPercent(price, discontPrice) {
  if (!discontPrice || Number(discontPrice) >= Number(price)) return 0;
  return Math.round(((Number(price) - Number(discontPrice)) / Number(price)) * 100);
}
