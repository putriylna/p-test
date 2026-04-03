import CartItem from "./CartItem";
import { MdShoppingCart } from "react-icons/md";

export default function Cart({ state, dispatch }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
    
      <h2 className="text-xl font-bold mb-4"> <MdShoppingCart className="inline mr-2" /> Keranjang Belanja</h2>

      {state.items.length === 0 ? (
        <p className="text-gray-500">Keranjang masih kosong</p>
      ) : (
        <ul className="space-y-2">
          {state.items.map((item) => (
            <CartItem key={item.id} item={item} dispatch={dispatch} />
          ))}
        </ul>
      )}

      <div className="mt-6 border-t pt-4 space-y-2">
        <p className="font-semibold">
          Total Items: <span>{state.totalItems}</span>
        </p>
        <p className="font-bold text-lg">
          Total Harga: Rp{state.totalPrice.toLocaleString()}
        </p>

        <button
          onClick={() => dispatch({ type: "CLEAR_CART" })}
          className="w-full mt-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
        >
          Kosongkan Keranjang
        </button>
      </div>
    </div>
  );
}
