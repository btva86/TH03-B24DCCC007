import React from 'react';

type Props = {
  category: string;
  setCategory: (category: string) => void;
  
  minPrice: number | '';
  maxPrice: number | '';
  setMinPrice: (minPrice: number | '') => void;
  setMaxPrice: (maxPrice: number | '') => void;
};

const FilterBar: React.FC<Props> = ({
  category,
  setCategory,
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice, 
}) => {
  const handlePriceChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setPrice: (price: number | '') => void
  ) => {
    const value = e.target.value;
    setPrice(value === '' ? '' : Number(value));
  };

  const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value === '' ? '' : Number(e.target.value);
    if (value === '' || maxPrice === '' || value <= maxPrice) {
      setMinPrice(value);
    }
  };

  const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value === '' ? '' : Number(e.target.value);
    if (value === '' || minPrice === '' || value >= minPrice) {
      setMaxPrice(value);
    }
  };

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <select
        value={category}
        onChange={e => setCategory(e.target.value)}
        aria-label="Chọn danh mục"
      >
        <option value="">Tất cả danh mục</option>
        <option value="Quần áo">Quần áo</option>
        <option value="Đồ ăn">Đồ ăn</option>
        <option value="Sách">Sách</option>
        <option value="Khác">Khác</option>
      </select>
      
      <input
        placeholder="Min giá"
        type="number"
        value={minPrice} 
        onChange={handleMinPriceChange}
        aria-label="Giá tối thiểu"
      />

      <input
        placeholder="Max giá"
        type="number"
        value={maxPrice} 
        onChange={handleMaxPriceChange}
        aria-label="Giá tối đa"
      />
    </div>
  );
};

export default FilterBar;