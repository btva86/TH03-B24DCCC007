import React from 'react';
import ProductForm from '../components/ProductForm';
import { useProductContext } from '../context/ProductContext';
import { useNavigate } from 'react-router-dom';

const AddProduct: React.FC = () => {
  const { dispatch } = useProductContext();
  const navigate = useNavigate();

  const handleSubmit = (values: any) => {
    dispatch({ type: 'add', payload: values });
    navigate('/');
  };

  return (
    <div>
      <h2>Thêm sản phẩm</h2>
      <ProductForm onSubmit={handleSubmit} />
    </div>
  );
};

export default AddProduct;
