import React from 'react';

interface Product {
  id: string;
  categoria: string;
  nombre: string;
  descripcion: string;
  precio: number;
}

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <div className="bg-neutral-800/50 p-4 rounded-xl border border-neutral-800 flex justify-between items-center gap-4 hover:border-neutral-700 transition-colors">
      <div className="flex-1">
        <h3 className="font-bold text-neutral-100 mb-1">{product.nombre}</h3>
        {product.descripcion && (
          <p className="text-xs text-neutral-400 leading-relaxed line-clamp-2">
            {product.descripcion}
          </p>
        )}
        <p className="text-orange-500 font-semibold mt-2">
          ${product.precio.toLocaleString('es-CL')}
        </p>
      </div>
      
      <button 
        onClick={() => onAdd(product)}
        className="shrink-0 bg-orange-600 hover:bg-orange-500 text-white font-bold w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95"
        aria-label="Agregar"
      >
        +
      </button>
    </div>
  );
}
