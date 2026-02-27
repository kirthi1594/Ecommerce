import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductGrid from '../components/products/ProductGrid';
import ProductFilters from '../components/products/ProductFilters';
import Pagination from '../components/ui/Pagination';
import Spinner from '../components/ui/Spinner';

export default function ProductsPage() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    search: '',
    minPrice: '',
    maxPrice: '',
    rating: '',
    sort: '',
    limit: 12,
  });

  const { products, loading, error, page, setPage, pages, total } = useProducts(filters);

  // Reset page when filters change
  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Products</h1>
        {!loading && <p className="text-sm text-gray-500">{total} products found</p>}
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <ProductFilters filters={filters} onChange={handleFiltersChange} />

        <div className="flex-1">
          {loading ? (
            <Spinner />
          ) : error ? (
            <div className="text-center py-12 text-red-600">{error}</div>
          ) : (
            <>
              <ProductGrid products={products} />
              <Pagination page={page} pages={pages} onPageChange={setPage} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
