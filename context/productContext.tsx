"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Product } from "@/types";
import { fetchProducts } from "@/lib/api/productApi";

type ProductContextType = {
  products: Product[];
};

const ProductContext = createContext<ProductContextType | null>(null);

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  return (
    <ProductContext.Provider value={{ products }}>{children}</ProductContext.Provider>
  );
};

export const useProducts = () => {
  return useContext(ProductContext)!;
};
