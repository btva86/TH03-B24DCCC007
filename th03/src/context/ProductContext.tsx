import React, { createContext, useContext, useReducer, ReactNode, Dispatch } from 'react';
import { Product } from '../type';
import { productReducer, ProductAction } from '../reducers/ProductReducer';
import { initialProducts } from '../data';

type ProductState = {
  products: Product[];
  nextId: number;
};

const initialState: ProductState = {
  products: initialProducts,
  nextId: Math.max(...initialProducts.map(p => p.id)) + 1,
};

type ProductContextType = {
  state: ProductState;
  dispatch: Dispatch<ProductAction>;
};

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const useProductContext = () => {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error('useProductContext must be used within ProductProvider');
  return ctx;
};

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};
