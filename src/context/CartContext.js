import { createContext, useContext, useReducer, useMemo } from 'react';

// Estado inicial del carrito
const initialState = { items: [] };

// Definimos acciones del reducer
const ADD_ITEM = 'ADD_ITEM';
const REMOVE_ITEM = 'REMOVE_ITEM';
const UPDATE_QUANTITY = 'UPDATE_QUANTITY';
const CLEAR_CART = 'CLEAR_CART';

function cartReducer(state, action) {
  switch (action.type) {
    case ADD_ITEM: {
      const existingIndex = state.items.findIndex(item => item.id === action.payload.id);
      if (existingIndex >= 0) {
        const updatedItems = [...state.items];
        updatedItems[existingIndex] = {
          ...updatedItems[existingIndex],
          quantity: updatedItems[existingIndex].quantity + 1,
        };
        return { ...state, items: updatedItems };
      }
      return { ...state, items: [...state.items, { ...action.payload, quantity: 1 }] };
    }
    case REMOVE_ITEM:
      return { ...state, items: state.items.filter(item => item.id !== action.payload) };
    case UPDATE_QUANTITY:
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
    case CLEAR_CART:
      return initialState;
    default:
      return state;
  }
}

const CartContext = createContext(null);   // Inicialmente null para forzar detección de error

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const actions = useMemo(
    () => ({
      addItem: (book) => dispatch({ type: ADD_ITEM, payload: book }),
      removeItem: (id) => dispatch({ type: REMOVE_ITEM, payload: id }),
      updateQuantity: (id, quantity) =>
        dispatch({ type: UPDATE_QUANTITY, payload: { id, quantity } }),
      clearCart: () => dispatch({ type: CLEAR_CART }),
    }),
    []
  );

  const total = useMemo(
    () => state.items.reduce((sum, item) => sum + item.precio * item.quantity, 0),
    [state.items]
  );

  const value = useMemo(
    () => ({
      items: state.items,
      total,
      ...actions,
    }),
    [state.items, total, actions]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe ser usado dentro de un CartProvider');
  }
  return context;
};