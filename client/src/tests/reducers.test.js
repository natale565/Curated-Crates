import { describe, it, expect } from 'vitest';
import { reducer, initialState } from '../utils/reducers';
import { ADD_TO_CART, ADD_MULTIPLE_TO_CART, REMOVE_FROM_CART, UPDATE_CART_QUANTITY } from '../utils/actions';

const box = { _id: '1', name: 'Coffee', price: 39.99, purchaseQuantity: 1, shippingFrequency: 'monthly' };

describe('cart reducer', () => {
  it('adds a box to the cart and opens it', () => {
    const state = reducer(initialState, { type: ADD_TO_CART, subscriptionBox: box });
    expect(state.cart).toHaveLength(1);
    expect(state.cartOpen).toBe(true);
  });

  it('updates quantity and frequency without mutating the old state', () => {
    const before = { ...initialState, cart: [box] };
    const after = reducer(before, {
      type: UPDATE_CART_QUANTITY,
      _id: '1',
      purchaseQuantity: 2,
      shippingFrequency: 'quarterly',
    });
    expect(after.cart[0]).toMatchObject({ purchaseQuantity: 2, shippingFrequency: 'quarterly' });
    expect(before.cart[0].purchaseQuantity).toBe(1);
  });

  it('does not duplicate items restored from storage', () => {
    const state = reducer({ ...initialState, cart: [box] }, { type: ADD_MULTIPLE_TO_CART, subscriptionBoxes: [box] });
    expect(state.cart).toHaveLength(1);
  });

  it('removes a box and closes the cart when empty', () => {
    const state = reducer({ ...initialState, cart: [box], cartOpen: true }, { type: REMOVE_FROM_CART, _id: '1' });
    expect(state.cart).toHaveLength(0);
    expect(state.cartOpen).toBe(false);
  });
});
