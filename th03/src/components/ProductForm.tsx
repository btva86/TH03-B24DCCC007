import React, { useState } from 'react';
import { Category, Product } from '../type';
import {
  validateName,
  validatePrice,
  validateQuantity,
  validateCategory,
} from '../utils/validators';

type FormProps = {
  onSubmit: (values: Omit<Product, 'id'> | Product) => void;
  initialData?: Product;
};

const categories: Category[] = [
  'Điện tử',
  'Quần áo',
  'Đồ ăn',
  'Sách',
  'Khác',
];

const ProductForm: React.FC<FormProps> = ({ onSubmit, initialData }) => {
  const [ten, setTen] = useState(initialData?.ten ?? '');
  const [danhMuc, setDanhMuc] = useState<Category | ''>(
    initialData?.danhMuc ?? ''
  );
  const [gia, setGia] = useState<number | ''>(initialData?.gia ?? '');
  const [soLuong, setSoLuong] = useState<number | ''>(
    initialData?.soLuong ?? ''
  );
  const [moTa, setMoTa] = useState(initialData?.moTa ?? '');

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const errs: Record<string, string> = {};

    const nameErr = validateName(ten);
    if (nameErr) errs.ten = nameErr;

    const catErr = validateCategory(danhMuc as string);
    if (catErr) errs.danhMuc = catErr;

    const priceErr = validatePrice(Number(gia));
    if (priceErr || Number(gia) < 0) {
      errs.gia = priceErr || 'Giá không được nhỏ hơn 0';
    }

    const qtyErr = validateQuantity(Number(soLuong));
    if (qtyErr || Number(soLuong) < 0) {
      errs.soLuong = qtyErr || 'Số lượng không được nhỏ hơn 0';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    onSubmit({
      ten: ten.trim(),
      danhMuc: danhMuc as Category,
      gia: Number(gia),
      soLuong: Number(soLuong),
      moTa: moTa.trim(),
      ...(initialData && { id: initialData.id }),
    } as any);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 600 }}>
      <div>
        <label htmlFor="ten">Tên sản phẩm:</label>
        <input
          id="ten"
          value={ten}
          onChange={(e) => setTen(e.target.value)}
          aria-label="Tên sản phẩm"
        />
        {errors.ten && <p style={{ color: 'red' }}>{errors.ten}</p>}
      </div>

      <div>
        <label htmlFor="danhMuc">Danh mục:</label>
        <select
          id="danhMuc"
          value={danhMuc}
          onChange={(e) => setDanhMuc(e.target.value as Category)}
          aria-label="Danh mục sản phẩm"
        >
          <option value="">-- Chọn danh mục --</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {errors.danhMuc && <p style={{ color: 'red' }}>{errors.danhMuc}</p>}
      </div>

      <div>
        <label htmlFor="gia">Giá:</label>
        <input
          id="gia"
          type="number"
          value={gia}
          onChange={(e) =>
            setGia(e.target.value === '' ? '' : Number(e.target.value))
          }
          aria-label="Giá sản phẩm"
        />
        {errors.gia && <p style={{ color: 'red' }}>{errors.gia}</p>}
      </div>

      <div>
        <label htmlFor="soLuong">Số lượng:</label>
        <input
          id="soLuong"
          type="number"
          value={soLuong}
          onChange={(e) =>
            setSoLuong(e.target.value === '' ? '' : Number(e.target.value))
          }
          aria-label="Số lượng sản phẩm"
        />
        {errors.soLuong && <p style={{ color: 'red' }}>{errors.soLuong}</p>}
      </div>

      <div>
        <label htmlFor="moTa">Mô tả:</label>
        <textarea
          id="moTa"
          value={moTa}
          onChange={(e) => setMoTa(e.target.value)}
          aria-label="Mô tả sản phẩm"
        />
      </div>

      <button type="submit">Lưu</button>
    </form>
  );
};

export default ProductForm;