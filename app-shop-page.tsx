'use client';

import { useSearchParams } from 'next/navigation';
import { FilterSidebar } from '@/components/shop/filter-sidebar';
import { ProductGrid } from '@/components/shop/product-grid';
import { useState, useEffect } from 'react';
import { products } from '@/data/products';

export default function ShopPage() {
  const searchParams = useSearchParams();
  const zip = searchParams.get('zip');
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    minPrice: '',
    maxPrice: '',
    material: '',
    size: '',
    sort: 'default',
  });

  useEffect(() => {
    let result = [...products];
    if (filters.search) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(filters.search.toLowerCase())
      );
    }
    if (filters.category) {
      result = result.filter((p) => p.category === filters.category);
    }
    if (filters.minPrice) {
      result = result.filter((p) => p.startingPrice >= Number(filters.minPrice));
    }
    if (filters.maxPrice) {
      result = result.filter((p) => p.startingPrice <= Number(filters.maxPrice));
    }
    if (filters.material) {
      result = result.filter((p) => p.material.toLowerCase() === filters.material.toLowerCase());
    }
    if (filters.size) {
      result = result.filter((p) => p.size.toLowerCase() === filters.size.toLowerCase());
    }
    if (filters.sort === 'price_asc') result.sort((a, b) => a.startingPrice - b.startingPrice);
    else if (filters.sort === 'price_desc') result.sort((a, b) => b.startingPrice - a.startingPrice);
    else if (filters.sort === 'rating') result.sort((a, b) => b.rating - a.rating);
    setFilteredProducts(result);
  }, [filters]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-32">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Tjänster</h1>
        {zip && <p className="text-gray-500">Priser för postnummer {zip}</p>}
      </div>
      <div className="flex flex-col lg:flex-row gap-10">
        <FilterSidebar filters={filters} setFilters={setFilters} />
        <ProductGrid products={filteredProducts} />
      </div>
    </div>
  );
}