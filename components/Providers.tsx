"use client";

import { CartProvider } from "@/context/cartContext";
import { ProductProvider } from "@/context/productContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ProductProvider>
      <CartProvider>{children}</CartProvider>
    </ProductProvider>
  );
}
