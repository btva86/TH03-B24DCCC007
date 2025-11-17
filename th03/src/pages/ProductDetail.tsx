import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useProductContext } from '../context/ProductContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const { state, dispatch } = useProductContext();
  const navigate = useNavigate();

  const pid = Number(id);
  const product = state.products.find(p => p.id === pid);

  if (!product) {
    return <div>Không tìm thấy sản phẩm. <Link to="/">Về trang chủ</Link></div>;
  }

  const onDelete = () => {
    if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      dispatch({ type: 'delete', payload: { id: product.id } });
      navigate('/');
    }
  };

  return (
    <div>
      <h2>{product.ten}</h2>
      <p><strong>Danh mục:</strong> {product.danhMuc}</p>
      <p><strong>Giá:</strong> {product.gia.toLocaleString()} VND</p>
      <p><strong>Số lượng:</strong> {product.soLuong}</p>
      <p><strong>Mô tả:</strong> {product.moTa}</p>
      <div style={{ marginTop: 12 }}>
        <button onClick={() => navigate(`/edit/${product.id}`)}>Chỉnh sửa</button>
        <button onClick={onDelete} style={{ marginLeft: 8 }}>Xóa</button>
      </div>
    </div>
  );
};

export default ProductDetail;
