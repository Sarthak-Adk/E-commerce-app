"use client";

import { useCart } from "@/context/cartContext";
import type { Product } from "@/types";

const genderLabel: Record<Product["gender"], string> = {
  men: "Men",
  women: "Women",
  baby: "Baby",
};

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart } = useCart();

  return (
    <div className="border border-gray-200 p-4 rounded-lg bg-white flex flex-col h-full shadow-sm hover:shadow-md transition-shadow">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 mx-auto object-contain"
      />

      <div className="mt-3 flex gap-2 flex-wrap items-center">
        <span className="text-[10px] uppercase tracking-wide font-semibold px-2 py-0.5 rounded bg-gray-100 text-gray-700">
          {genderLabel[product.gender]}
        </span>
      </div>

      <h3 className="mt-2 font-semibold">{product.name}</h3>
      <p className="text-xs text-gray-500 mt-1">
        Sizes: {product.sizes.slice(0, 4).join(", ")}
        {product.sizes.length > 4 ? "…" : ""}
      </p>

      <div>
        <span>${product.price}</span>
        {product.oldPrice && (
          <span className="line-through ml-2 text-gray-400">
            ${product.oldPrice}
          </span>
        )}
      </div>

      <button
        onClick={() => addToCart(product)}
        className="mt-2 w-full bg-black text-white py-2"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;