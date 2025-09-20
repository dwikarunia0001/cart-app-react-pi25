import Counter from './Counter';

export default function CartItem({ item, onQuantityChange }) {
  const handleIncrement = () => onQuantityChange(item.id, item.quantity + 1);
  const handleDecrement = () => onQuantityChange(item.id, item.quantity - 1);

  const totalItemPrice = (item.price * item.quantity).toFixed(2);

  return (
    <div className="flex items-center p-4 bg-gray-800 rounded-lg border-2 border-blue-500 gap-4 my-2">
      {/* Gambar Produk */}
      <img
        src={item.image}
        alt={item.name}
        className="w-14 h-14 object-cover rounded-md border-2 border-red-500"
      />

      {/* Nama Produk */}
      <span className="text-red-500 font-medium flex-1">{item.name}</span>

      {/* Harga Satuan */}
      <span className="text-red-500 font-bold">${item.price.toFixed(2)}</span>

      {/* Counter */}
      <Counter
        value={item.quantity}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
      />

      {/* Total Harga Item */}
      <span className="text-red-500 font-bold ml-auto">${totalItemPrice}</span>
    </div>
  );
};

