import { getAsset } from "./getAsset";

// Cloudinary image ko chhota + optimized format mein mangwata hai
export const optimizeImage = (url, width = 600) => {
  if (!url || !url.includes("/upload/")) return url;
  return url.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`);
};

// Pehle admin se upload ki hui image, na ho to purani local image (product-<slug>)
export const getProductImage = (product, width = 600) => {
  const remote = product?.images?.[0]?.url || product?.imageUrl;
  if (remote) return optimizeImage(remote, width);

  if (product?.imageName) return getAsset(product.imageName);
  if (product?.slug) return getAsset(`product-${product.slug}`);
  return null;
};