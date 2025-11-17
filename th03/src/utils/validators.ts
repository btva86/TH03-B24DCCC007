export const validateName = (ten: string) => {
    if (!ten || ten.trim().length === 0) return 'Tên sản phẩm bắt buộc';
    if (ten.trim().length < 3) return 'Tên phải có ít nhất 3 ký tự';
    return '';
  };
  
  export const validatePrice = (gia: number) => {
    if (gia === undefined || gia === null || Number.isNaN(gia)) return 'Giá bắt buộc';
    if (gia <= 0) return 'Giá phải là số dương';
    return '';
  };
  
  export const validateQuantity = (soLuong: number) => {
    if (soLuong === undefined || soLuong === null || Number.isNaN(soLuong)) return 'Số lượng bắt buộc';
    if (!Number.isInteger(soLuong) || soLuong <= 0) return 'Số lượng phải là số nguyên dương';
    return '';
  };
  
  export const validateCategory = (danhMuc?: string) => {
    if (!danhMuc) return 'Danh mục bắt buộc';
    return '';
  };
  