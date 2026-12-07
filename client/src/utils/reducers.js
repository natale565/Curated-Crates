import {
  UPDATE_PRODUCTS,
  ADD_TO_CART,
  UPDATE_CART_QUANTITY,
  REMOVE_FROM_CART,
  ADD_MULTIPLE_TO_CART,
  CLEAR_CART,
  TOGGLE_CART,
} from './actions';

export const initialState = {
  subscriptionBoxes: [],
  cart: [],
  cartOpen: false,
};

export function reducer(state, action) {
  switch (action.type) {
    case UPDATE_PRODUCTS:
      return { ...state, subscriptionBoxes: [...action.subscriptionBoxes] };

    case ADD_TO_CART: {
      const box = action.subscriptionBox;
      if (!box?._id || !box.name || box.price == null) return state;
      return { ...state, cartOpen: true, cart: [...state.cart, { ...box }] };
    }

    case ADD_MULTIPLE_TO_CART: {
      // Skip anything already in the cart so reloading from IndexedDB can't duplicate items.
      const ids = new Set(state.cart.map((item) => item._id));
      const incoming = action.subscriptionBoxes.filter((item) => !ids.has(item._id));
      return { ...state, cart: [...state.cart, ...incoming] };
    }

    case UPDATE_CART_QUANTITY:
      return {
        ...state,
        cartOpen: true,
        cart: state.cart.map((item) =>
          item._id === action._id
            ? {
                ...item,
                purchaseQuantity: action.purchaseQuantity,
                shippingFrequency: action.shippingFrequency ?? item.shippingFrequency,
              }
            : item
        ),
      };

    case REMOVE_FROM_CART: {
      const cart = state.cart.filter((item) => item._id !== action._id);
      return { ...state, cartOpen: cart.length > 0, cart };
    }

    case CLEAR_CART:
      return { ...state, cartOpen: false, cart: [] };

    case TOGGLE_CART:
      return { ...state, cartOpen: !state.cartOpen };

    default:
      return state;
  }
}
