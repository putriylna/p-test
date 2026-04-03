import { useReducer } from "react";
import { cartReducer, initialState } from "./reducer/cartReducer";
import ProductList from "./components/productList";
import Cart from "./components/Cart";

export default function App() {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  return (
    <div>
      <ProductList dispatch={dispatch} />
      <Cart state={state} dispatch={dispatch} />
    </div>
  );
}
