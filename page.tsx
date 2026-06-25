'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';
import Cart, { CartItem } from '@/components/Cart';
import menuData from '@/data/menu.json';

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Agrupar menú por categoría
  const categoriesMap = menuData.reduce((acc, item) => {
    if (!acc[item.categoria]) {
      acc[item.categoria] = [];
    }
    acc[item.categoria].push(item);
    return acc;
  }, {} as Record<string, typeof menuData>);

  const categories = Object.keys(categoriesMap);

  const handleAddToCart = (product: typeof menuData[0]) => {
    setCartItems(prev => {
      // Como cada nota hace que el producto sea "único" desde la perspectiva del usuario,
      // al agregar desde la tarjeta siempre creamos una nueva línea sin notas inicialmente.
      // Si el usuario quiere sumar cantidad al mismo sin notas, buscamos si existe uno sin notas.
      const existingItem = prev.find(item => item.productId === product.id && item.nota === '');
      if (existingItem) {
        return prev.map(item => 
          item.id === existingItem.id 
            ? { ...item, cantidad: item.cantidad + 1 } 
            : item
        );
      }
      
      return [...prev, {
        id: crypto.randomUUID(), // unique cart line id
        productId: product.id,
        nombre: product.nombre,
        precio: product.precio,
        cantidad: 1,
        nota: ''
      }];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQuantity = item.cantidad + delta;
          return newQuantity > 0 ? { ...item, cantidad: newQuantity } : item;
        }
        return item;
      }).filter(item => item.cantidad > 0);
    });
  };

  const handleUpdateNote = (id: string, note: string) => {
    setCartItems(prev => 
      prev.map(item => item.id === id ? { ...item, nota: note } : item)
    );
  };

  const handleRemove = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <main className="min-h-screen bg-neutral-950">
      <Header categories={categories} />
      
      <div className="p-4 space-y-12">
        {categories.map((category) => (
          <section key={category} id={category.replace(/\s+/g, '-').toLowerCase()} className="scroll-mt-36">
            <h2 className="text-2xl font-bold text-white mb-4 pl-2 border-l-4 border-orange-500 uppercase tracking-wide">
              {category}
            </h2>
            <div className="grid gap-3">
              {categoriesMap[category].map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAdd={handleAddToCart}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      <Cart 
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onUpdateNote={handleUpdateNote}
        onRemove={handleRemove}
      />
    </main>
  );
}
