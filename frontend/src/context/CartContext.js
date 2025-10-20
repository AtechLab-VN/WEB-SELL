import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const getItemId = (itemOrId) => {
  if (itemOrId && typeof itemOrId === 'object') {
    return itemOrId._id ?? itemOrId.id;
  }
  return itemOrId;
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      const payloadId = getItemId(action.payload);
      const existingItem = state.items.find(item => getItemId(item) === payloadId);
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            getItemId(item) === payloadId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }]
      };
    
    case 'REMOVE_FROM_CART':
      const removeId = getItemId(action.payload);
      return {
        ...state,
        items: state.items.filter(item => getItemId(item) !== removeId)
      };
    
    case 'UPDATE_QUANTITY':
      const updateId = getItemId(action.payload.id);
      return {
        ...state,
        items: state.items.map(item =>
          getItemId(item) === updateId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ).filter(item => item.quantity > 0)
      };
    
    case 'CLEAR_CART':
      return {
        ...state,
        items: []
      };
    
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const readInitialState = () => {
    try {
      const raw = localStorage.getItem('cart');
      if (!raw) return { items: [] };
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.items)) return { items: [] };
      return { items: parsed.items };
    } catch {
      return { items: [] };
    }
  };

  const [state, dispatch] = useReducer(cartReducer, undefined, readInitialState);

  // Persist to localStorage whenever items change
  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify({ items: state.items }));
    } catch {
      // ignore quota or serialization errors
    }
  }, [state.items]);

  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  const removeFromCart = (productId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  const updateQuantity = (productId, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const getTotalPrice = () => {
    return state.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  };

  const value = {
    items: state.items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getTotalItems
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
