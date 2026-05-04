"use client";

import ProductCard from "@/components/productCard";
import Link from "next/link";
import { useProducts } from "@/context/productContext";

const LANDING_COUNT = 4;

export default function FeaturedProducts() {
  const { products } = useProducts();
  const featured = products.slice(0, LANDING_COUNT);

  return (
    <section className="container mx-auto px-[165px] py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold">Featured picks</h2>
          <p className="text-gray-600 text-sm mt-1">
            A curated selection — browse the full catalogue on Categories.
          </p>
        </div>
        <Link
          href="/categories"
          className="text-sm font-semibold underline underline-offset-4 hover:no-underline"
        >
          Shop all categories
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
