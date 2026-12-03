export const isMarketplaceProduct = (product) =>
  Boolean(product?.source && product?.productUrl);
