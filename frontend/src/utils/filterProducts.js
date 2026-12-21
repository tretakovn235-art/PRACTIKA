import { getActualPrice } from './priceUtils';

export function filterAndSortProducts(items, { minPrice, maxPrice, onlyDiscount, sortBy }) {
  let result = [...items];

  if (minPrice !== '' && !Number.isNaN(Number(minPrice))) {
    result = result.filter((item) => getActualPrice(item) >= Number(minPrice));
  }
  if (maxPrice !== '' && !Number.isNaN(Number(maxPrice))) {
    result = result.filter((item) => getActualPrice(item) <= Number(maxPrice));
  }
  if (onlyDiscount) {
    result = result.filter((item) => item.discont_price !== null && item.discont_price !== undefined);
  }

  if (sortBy === 'price_asc') {
    result.sort((a, b) => getActualPrice(a) - getActualPrice(b));
  } else if (sortBy === 'price_desc') {
    result.sort((a, b) => getActualPrice(b) - getActualPrice(a));
  } else if (sortBy === 'title_asc') {
    result.sort((a, b) => a.title.localeCompare(b.title));
  }

  return result;
}
