import { Product } from '../type';

export type ProductState = {
  products: Product[];
  nextId: number;
};

export type ProductAction =
  | { type: 'add'; payload: Omit<Product, 'id'> }
  | { type: 'update'; payload: Product }
  | { type: 'delete'; payload: { id: number } };

export const productReducer = (state: ProductState, action: ProductAction): ProductState => {
  switch (action.type) {
    case 'add': {
      const newProduct: Product = { id: state.nextId, ...action.payload };
      return { ...state, products: [newProduct, ...state.products], nextId: state.nextId + 1 };
    }
    case 'update': {
      const updated = state.products.map(p => (p.id === action.payload.id ? action.payload : p));
      return { ...state, products: updated };
    }
    case 'delete': {
      const filtered = state.products.filter(p => p.id !== action.payload.id);
      return { ...state, products: filtered };
    }
    default:
      return state;
  }
};
