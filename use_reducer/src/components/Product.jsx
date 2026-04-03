import { useReducer } from "react";
import { FaCartShopping } from "react-icons/fa6";
import { RiDeleteBin5Fill } from "react-icons/ri";
import toast, { Toaster } from "react-hot-toast";

const initialState = {
  cart: [],
  checkedIds: [],
};

function reducer(state, action) {
  switch (action.type) {
    case "added": {
      const existingItem = state.cart.find(
        (item) => item.id === action.id
      );

      let newCart;

      if (existingItem) {
        newCart = state.cart.map((item) =>
          item.id === action.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        newCart = [
          ...state.cart,
          {
            id: action.id,
            name: action.name,
            price: action.price,
            image: action.image,
            quantity: 1,
          },
        ];
      }

      return {
        ...state,
        cart: newCart,
      };
    }

    case "increase_quantity":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      };

    case "decrease_quantity":
      return {
        ...state,
        cart: state.cart
          .map((item) =>
            item.id === action.id
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0),
        checkedIds: state.checkedIds.filter(
          (id) =>
            state.cart.find((item) => item.id === id)?.quantity > 1
        ),
      };

    case "removed":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.id),
        checkedIds: state.checkedIds.filter((id) => id !== action.id),
      };

    case "clear_cart":
      return {
        cart: [],
        checkedIds: [],
      };

    case "toggle_checked": {
      const id = action.id;
      const isChecked = state.checkedIds.includes(id);

      return {
        ...state,
        checkedIds: isChecked
          ? state.checkedIds.filter((x) => x !== id)
          : [...state.checkedIds, id],
      };
    }

    case "check_all":
      return {
        ...state,
        checkedIds: state.cart.map((item) => item.id),
      };

    case "uncheck_all":
      return {
        ...state,
        checkedIds: [],
      };

    case "remove_checked":
      return {
        ...state,
        cart: state.cart.filter(
          (item) => !state.checkedIds.includes(item.id)
        ),
        checkedIds: [],
      };

    default:
      throw new Error("Unknown action: " + action.type);
  }
}

export default function Product() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { cart, checkedIds } = state;

  const notify = (message) => toast.success(message);

  const checkedItems = cart.filter((item) =>
    checkedIds.includes(item.id)
  );

  const checkedTotalItems = checkedItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const checkedTotalPrice = checkedItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  //calculate the total items
  const productList = [
    {
        id: 1,
        name: "Laptop ASUS VivoBook",
        price: 8500000,
        image: "https://images.unsplash.com/photo-1636211990414-8edec17ba047?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 2,
        name: "Mouse Logitech Wireless",
        price: 250000,
        image: "https://plus.unsplash.com/premium_photo-1760761216868-7503c2f5c892?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 3,
        name: "Keyboard Mechanical Keychron",
        price: 1200000,
        image: "https://images.unsplash.com/photo-1701338678701-c053ba5d6ee1?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 4,
        name: "Monitor Samsung 24 Inch",
        price: 2800000,
        image: "https://images.unsplash.com/photo-1635976457744-900f79574c3d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 5,
        name: "Headset Gaming HyperX",
        price: 1500000,
        image: "https://plus.unsplash.com/premium_photo-1678099940967-73fe30680949?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 6,
        name: "Webcam Logitech HD",
        price: 950000,
        image: "https://images.unsplash.com/photo-1623949556303-b0d17d198863?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 7,
        name: "Flashdisk Sandisk 64GB",
        price: 180000,
        image: "https://media.istockphoto.com/id/611766204/id/foto/set-mockup-desain-drive-usb-terbuka-kosong-hitam-putih.webp?s=1024x1024&w=is&k=20&c=YetAwkgNoMk8wQ3MQndng2s4WW7TIRy8k55W7sebTa8="
    },
    {
        id: 8,
        name: "External Hard Drive 1TB",
        price: 1100000,
        image: "https://images.unsplash.com/photo-1624895608078-e9f564cbe3fa?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        id: 9,
        name: "Cooling Pad Laptop",
        price: 350000,
        image: "https://img.freepik.com/premium-photo/good-quality-shiny-laptop-cooling-mat-white-png-transparent-background_94628-51093.jpg?semt=ais_hybrid&w=740&q=80"
    },
    {
        id: 10,
        name: "USB Hub Type C",
        price: 275000,
        image: "https://upload.jaknot.com/2023/12/images/products/972621/original/bakeey-usb-hub-type-c-6-in-1-hdmi-4k-display-fast-charge-adaptor-bk6.jpg"
    },
  ]

  function handleAddProduct(product) {
    dispatch({
      type: "added",
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });

    notify(`${product.name} ditambahkan ke cart`);
  }

  return (
    <div className="p-6 space-y-6">
      <Toaster position="top-center" />

      <h1 className="text-2xl font-extrabold text-center">
        Product Store
      </h1>

      {/* PRODUCT LIST */}
      <h2 className="text-xl font-bold">Product List</h2>
      <ul className="grid grid-cols-3 gap-4">
        {productList.map((product) => (
          <li key={product.id} className="border p-4 rounded">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-40 object-cover rounded mb-3"
            />
            <p className="font-semibold">{product.name}</p>
            <p className="text-gray-600 mb-3">
              Rp{product.price.toLocaleString("id-ID")}
            </p>

            <button
              onClick={() => handleAddProduct(product)}
              className="w-full bg-green-200 text-green-700 py-2 rounded"
            >
              <FaCartShopping className="inline mr-2" />
              Add to Cart
            </button>
          </li>
        ))}
      </ul>

      {/* CART */}
      <h2 className="text-xl font-bold">Shopping Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">Cart is empty</p>
      ) : (
        <>
          {/* Selected all */}
          <div className="flex items-center gap-2 mb-3">
            <input
              type="checkbox"
              checked={
                checkedIds.length === cart.length && cart.length > 0
              }
              onChange={(e) =>
                dispatch({
                  type: e.target.checked ? "check_all" : "uncheck_all",
                })
              }
            />
            <span className="font-semibold">Selected all</span>
          </div>

          <ul className="space-y-3">
            {cart.map((item) => (
              <li
                key={item.id}
                className="flex justify-between items-center border p-3 rounded"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={checkedIds.includes(item.id)}
                    onChange={() =>
                      dispatch({
                        type: "toggle_checked",
                        id: item.id,
                      })
                    }
                  />

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded"
                  />

                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-gray-600">
                      Rp{item.price.toLocaleString("id-ID")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      dispatch({
                        type: "decrease_quantity",
                        id: item.id,
                      })
                    }
                    className="px-2 bg-gray-300 rounded"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      dispatch({
                        type: "increase_quantity",
                        id: item.id,
                      })
                    }
                    className="px-2 bg-gray-300 rounded"
                  >
                    +
                  </button>

                  <button
                    onClick={() =>
                      dispatch({
                        type: "removed",
                        id: item.id,
                      })
                    }
                    className="bg-red-200 text-red-600 px-3 py-1 rounded"
                  >
                    <RiDeleteBin5Fill className="inline mr-1" />
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {/* PRICE */}
          <h2 className="mt-2 text-lg font-bold text-green-700">
            Total price: Rp{""}
            {checkedTotalPrice.toLocaleString("id-ID")}
          </h2>

          {/* ACTIONS */}
          <div className="flex gap-3 mt-4">
            <button
              onClick={() => dispatch({ type: "remove_checked" })}
              disabled={checkedIds.length === 0}
              className="bg-red-500 text-white px-4 py-2 rounded disabled:opacity-50"
            >
              Clear all
            </button>

            <button
              disabled={checkedIds.length === 0}
              className="bg-green-600 text-white px-6 py-2 rounded disabled:opacity-50"
            >
              Checkout ({checkedTotalItems} item)
            </button>
          </div>
        </>
      )}
    </div>
  );
} 