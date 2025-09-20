import React from 'react';

export default function Counter ({ value, onIncrement, onDecrement }) {
  return (
    <div className="flex items-center gap-1">
      <button
        onClick={onDecrement}
        className="w-8 h-8 bg-white text-red-500 border border-red-500 rounded font-bold text-sm hover:bg-red-50 transition"
        aria-label="Decrease quantity"
      >
        -
      </button>
      <span className="text-white font-semibold w-6 text-center">{value}</span>
      <button
        onClick={onIncrement}
        className="w-8 h-8 bg-white text-red-500 border border-red-500 rounded font-bold text-sm hover:bg-red-50 transition"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
};

