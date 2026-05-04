"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

import ProductCard from "@/components/productCard";
import { useProducts } from "@/context/productContext";
import type { GenderFilter } from "@/types";

const GENDER_OPTIONS: { value: GenderFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "men", label: "Men" },
  { value: "women", label: "Women" },
  { value: "kids", label: "Kids" },
];

export default function Categories() {
  const { products } = useProducts();

  const searchParams = useSearchParams();
  const type = searchParams.get("type"); // 👈 from URL

  const [gender, setGender] = useState<GenderFilter>("all");
  const [size, setSize] = useState<string>("all");

  // 🔥 Sync URL → state
  useEffect(() => {
    if (type && ["men", "women", "kids"].includes(type)) {
      setGender(type as GenderFilter);
    }
  }, [type]);

  const sizes = useMemo(() => {
    const set = new Set<string>();
    for (const p of products) {
      for (const s of p.sizes) set.add(s);
    }
    return Array.from(set).sort((a, b) =>
      a.localeCompare(b, undefined, { numeric: true })
    );
  }, [products]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (gender !== "all" && p.gender !== gender) return false;
      if (size !== "all" && !p.sizes.includes(size)) return false;
      return true;
    });
  }, [products, gender, size]);

  return (
    <section className="container mx-auto px-[180px] py-12">
      <h1 className="text-3xl font-bold mb-2">Categories</h1>

      <p className="text-gray-600 mb-10 max-w-2xl">
        Filter by who you’re shopping for and size. Showing {filtered.length} of{" "}
        {products.length} items.
      </p>

      <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">
        {/* FILTERS */}
        <aside className="lg:w-60 shrink-0 space-y-8">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-gray-500 mb-3">
              Gender
            </h2>

            <div className="flex flex-wrap gap-2">
              {GENDER_OPTIONS.map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => setGender(value)}
                  className={`px-4 py-2 text-sm rounded-full border ${
                    gender === value
                      ? "bg-black text-white border-black"
                      : "bg-white border-gray-300"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* SIZE FILTER */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-gray-500 mb-3">
              Size
            </h2>

            <select
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            >
              <option value="all">All sizes</option>
              {sizes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </aside>

        {/* PRODUCTS */}
        <div className="flex-1">
          {filtered.length === 0 ? (
            <p>No products found</p>
          ) : (
            <div className="grid grid-cols-3 gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}