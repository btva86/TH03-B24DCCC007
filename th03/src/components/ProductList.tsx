import React from 'react';
import { Product } from '../type';
import ProductCard from './ProductCard';

const ProductList: React.FC<{ products: Product[] }> = ({ products }) => {
  if (!products.length) return <div>Không có sản phẩm phù hợp.</div>;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
};

export default ProductList;
