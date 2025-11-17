import React from 'react';
import { Product } from '../type';
import { Link, useNavigate } from 'react-router-dom';
import { useProductContext } from '../context/ProductContext';

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { dispatch } = useProductContext();
  const navigate = useNavigate();

  const onDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Xác nhận xóa?')) {
      dispatch({ type: 'delete', payload: { id: product.id } });
    }
  };

  return (
    <div style={{ border: '1px solid #ddd', padding: 12, borderRadius: 6 }}>
      <h3><Link to={`/products/${product.id}`}>{product.ten}</Link></h3>
      <p><strong>Giá:</strong> {product.gia.toLocaleString()} VND</p>
      <p><strong>Số lượng:</strong> {product.soLuong}</p>
      <p><strong>Danh mục:</strong> {product.danhMuc}</p>
      <div style={{ marginTop: 8 }}>
        <button onClick={() => navigate(`/edit/${product.id}`)}>Sửa</button>
        <button onClick={onDelete} style={{ marginLeft: 8 }}>Xóa</button>
      </div>
    </div>
  );
};

export default ProductCard;
