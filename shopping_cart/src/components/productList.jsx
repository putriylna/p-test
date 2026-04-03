import products from "../data/products";
import { FiMenu } from "react-icons/fi";
import { FaCartShopping } from "react-icons/fa6";

export default function ProductList({ dispatch }) {
  return (
    //Untuk menampilkan daftar produk yang dapat ditambahkan ke keranjang belanja
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4"> <FiMenu className="inline mr-2" /> Daftar Produk</h2>
      <div className="space-y-4">
        {/* map digunakan untuk menampilkan setiap produk dalam daftar produk */}
        {products.map((product) => (
          <div
            key={product.id}
            className="flex justify-between items-center border-b pb-2"
          >
            <div>
              <p className="font-semibold">{product.name}</p>
              <p className="text-sm text-gray-600">
                Rp{product.price.toLocaleString()}
              </p>
            </div>

            <button
              onClick={() =>
                dispatch({ type: "ADD_ITEM", payload: product }) // Mengirim aksi untuk menambahkan produk ke keranjang belanja menggunakan dispatch fungsi use Reducer
              }
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              <FaCartShopping className="inline mr-2" /> Tambah ke Keranjang
            </button>
          </div>
        ))}
      </div>
    </div>    
  );
}