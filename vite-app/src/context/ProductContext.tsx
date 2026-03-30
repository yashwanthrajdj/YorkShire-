import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { products as initialProducts } from '../data/products';
import type { Product } from '../data/products';

type ProductContextType = {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: number, product: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
};

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('yorkshireProducts');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (error) {
        console.error('Failed to parse products from local storage', error);
      }
    }
    return initialProducts;
  });

  useEffect(() => {
    localStorage.setItem('yorkshireProducts', JSON.stringify(products));
  }, [products]);

  const addProduct = (newProduct: Omit<Product, 'id'>) => {
    setProducts((prev) => {
      const maxId = prev.length > 0 ? Math.max(...prev.map((p) => p.id)) : 0;
      return [...prev, { ...newProduct, id: maxId + 1 }];
    });
  };

  const updateProduct = (id: number, updatedFields: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedFields } : p))
    );
  };

  const deleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  );
};
