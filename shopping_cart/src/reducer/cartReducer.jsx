// State awal untuk keranjang belanja
export const initialState = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
};

// Fungsi reducer untuk mengelola state keranjang belanja
export const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM": {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      );

      let updatedItems;

      if (existingItem) {
        updatedItems = state.items.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        updatedItems = [
          ...state.items,
          { ...action.payload, quantity: 1 },
        ];
      }

      return {
        items: updatedItems,
        totalItems: state.totalItems + 1,
        totalPrice: state.totalPrice + action.payload.price,
      };
    }

    case "INCREASE_QUANTITY": {
      const updatedItems = state.items.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

      const item = state.items.find((i) => i.id === action.payload);

      return {
        items: updatedItems,
        totalItems: state.totalItems + 1,
        totalPrice: state.totalPrice + item.price,
      };
    }

    case "DECREASE_QUANTITY": {
      const item = state.items.find((i) => i.id === action.payload);

      let updatedItems;

      if (item.quantity === 1) {
        updatedItems = state.items.filter((i) => i.id !== action.payload);
      } else {
        updatedItems = state.items.map((i) =>
          i.id === action.payload
            ? { ...i, quantity: i.quantity - 1 }
            : i
        );
      }

      return {
        items: updatedItems,
        totalItems: state.totalItems - 1,
        totalPrice: state.totalPrice - item.price,
      };
    }

    case "REMOVE_ITEM": {
      const item = state.items.find((i) => i.id === action.payload);

      return {
        items: state.items.filter((i) => i.id !== action.payload),
        totalItems: state.totalItems - item.quantity,
        totalPrice: state.totalPrice - item.price * item.quantity,
      };
    }

    case "CLEAR_CART":
      return initialState;

    default:
      return state;
  }
};
