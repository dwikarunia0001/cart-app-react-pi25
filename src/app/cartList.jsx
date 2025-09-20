import React from 'react';
import CartItem from './CartItem';

export default function CartList ({ items, onQuantityChange }) {
  return (
    <div className="p-6 bg-gray-200 min-h-screen">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Keranjang Belanja</h2>
      <div className="max-w-4xl mx-auto space-y-4">
        {items.map(item => (
          <CartItem
            key={item.id}
            item={item}
            onQuantityChange={onQuantityChange}
          />
        ))}
      </div>
    </div>
  );
};