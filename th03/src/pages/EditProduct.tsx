import React from 'react';
import ProductForm from '../components/ProductForm';
import { useProductContext } from '../context/ProductContext';
import { useNavigate, useParams } from 'react-router-dom';

const EditProduct: React.FC = () => {
  const { state, dispatch } = useProductContext();
  const { id } = useParams();
  const navigate = useNavigate();
  const pid = Number(id);
  const product = state.products.find(p => p.id === pid);

  if (!product) return <div>Không tìm thấy sản phẩm</div>;

  const handleSubmit = (values: any) => {
    dispatch({ type: 'update', payload: { ...values, id: product.id } });
    navigate(`/products/${product.id}`);
  };

  return (
    <div>
      <h2>Chỉnh sửa sản phẩm</h2>
      <ProductForm initialData={product} onSubmit={handleSubmit} />
    </div>
  );
};

export default EditProduct;
