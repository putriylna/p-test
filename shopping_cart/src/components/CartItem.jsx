//digunakan untuk menampilkan item dalam keranjang belanja menggunakan data item dan fungsi dispatch untuk mengelola aksi pada item yang di ambil dari props. props digunakan untuk mengirim data dari komponen induk ke komponen anak.
export default function CartItem({ item, dispatch }) {
  return (
    <li className="flex justify-between items-center border-b py-2">
      <div>
        <p className="font-semibold">{item.name}</p>
        <p className="text-sm text-gray-600">
          Rp{item.price.toLocaleString()} × {item.quantity}
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() =>
            dispatch({ type: "DECREASE_QUANTITY", payload: item.id })
          }
          className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
        >
          −
        </button>

        <button
          onClick={() =>
            dispatch({ type: "INCREASE_QUANTITY", payload: item.id })
          }
          className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
        >
          +
        </button>

        <button
          onClick={() =>
            dispatch({ type: "REMOVE_ITEM", payload: item.id })
          }
          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
        >
          ✕
        </button>
      </div>
    </li>
  );
}