import React, { useState, useMemo } from 'react';
import ProductList from '../components/ProductList';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import Pagination from '../components/Pagination';
import { useProductContext } from '../context/ProductContext';
import { Product } from '../type';

const ITEMS_PER_PAGE = 6;

const Home: React.FC = () => {
  const { state } = useProductContext();
  const [q, setQ] = useState('');
  const [category, setCategory] = useState<string | 'Tất cả'>('Tất cả');
  const [minPrice, setMinPrice] = useState<number | ''>('');
  const [maxPrice, setMaxPrice] = useState<number | ''>('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let data: Product[] = state.products;

    // search (name) real-time
    if (q.trim()) {
      const ql = q.trim().toLowerCase();
      data = data.filter(p => p.ten.toLowerCase().includes(ql));
    }

    // category
    if (category !== 'Tất cả') {
      data = data.filter(p => p.danhMuc === category);
    }

    // price range
    if (minPrice !== '') data = data.filter(p => p.gia >= Number(minPrice));
    if (maxPrice !== '') data = data.filter(p => p.gia <= Number(maxPrice));

    return data;
  }, [state.products, q, category, minPrice, maxPrice]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);

  const pageItems = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  return (
    <div>
      <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
        <SearchBar value={q} onChange={setQ} />
        <FilterBar
          category={category}
          setCategory={setCategory}
          minPrice={minPrice}
          maxPrice={maxPrice}
          setMinPrice={setMinPrice}
          setMaxPrice={setMaxPrice}
        />
      </div>

      <div style={{ marginBottom: 8 }}>
        <strong>Tổng sản phẩm:</strong> {filtered.length} — <strong>Trang:</strong> {currentPage}/{totalPages}
      </div>

      <ProductList products={pageItems} />

      <Pagination
        current={currentPage}
        totalPages={totalPages}
        onChange={p => setPage(p)}
      />
    </div>
  );
};

export default Home;
