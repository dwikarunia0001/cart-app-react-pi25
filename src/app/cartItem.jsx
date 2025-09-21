import Counter from "./counter";

export default function CartItem({ item, onQuantityChange }) {
  const handleIncrement = () => onQuantityChange(item.id, item.quantity + 1);
  const handleDecrement = () => onQuantityChange(item.id, item.quantity - 1);

  const totalItemPrice = (item.price * item.quantity).toFixed(2);

  return (
    <div className="flex flex-col items-center sm:flex-row sm:items-center sm:justify-start p-3 sm:p-4 bg-white rounded-lg border-2 border-[#6ecbff] gap-3 sm:gap-4 my-2 w-full">
      {/* Gambar Produk */}
      <img
        src={item.image}
        alt={item.name}
        className="w-12 px-2 py-1 sm:w-14 h-12 sm:h-14 bg-white object-cover rounded-md border-2 border-[#ff6fa2] flex-shrink-0"
      />

      {/* Nama Produk — Center on mobile, left on desktop */}
      <span className="text-[#ff6fa2] font-medium text-sm sm:text-base text-center sm:text-left max-w-xs sm:max-w-none flex-1">
        {item.name}
      </span>

      {/* Harga Satuan */}
      <span className="text-[#ff6fa2] font-bold text-sm sm:text-base whitespace-nowrap">
        ${item.price.toFixed(2)}
      </span>

      {/* Counter */}
      <Counter
        value={item.quantity}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
      />

      {/* Total Harga Item */}
      <span className="text-[#ff6fa2] font-bold text-sm sm:text-base whitespace-nowrap">
        ${totalItemPrice}
      </span>
    </div>
  );
}