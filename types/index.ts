/** Who the product is for (filters + catalog). */
export type ProductGender = "men" | "women" | "kids";

/** `all` = no gender filter applied. */
export type GenderFilter = ProductGender | "all";

export type Product = {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  brand: string;
  gender: ProductGender;
  /** Available sizes / fits for this SKU (shown in filters). */
  sizes: string[];
};

export type CartItem = Product & {
  quantity: number;
};
