import { createContext, useContext, useState, useEffect, useMemo } from "react";

const CartContext = createContext();

function getSavedCartItems() {
  try {
    const savedCart = localStorage.getItem("shopping-cart");
    const parsedCart = savedCart ? JSON.parse(savedCart) : [];

    return Array.isArray(parsedCart) ? parsedCart : [];
  } catch (err) {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(getSavedCartItems);

  useEffect(() => {
    localStorage.setItem("shopping-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  function addToCart(product) {
    if (!product || product.stock <= 0) return;

    setCartItems((currentItems) => {
      // if user added/clicked add-to-cart same product
      const existingItem = currentItems.find(
        (item) => item._id === product._id,
      );

      // if item already added, increase its qty
      if (existingItem) {
        return currentItems.map((item) => {
          if (item._id !== product._id) return item; //other items

          // if item is same
          return {
            ...item,
            quantity: Math.min(item.quantity + 1, Number(product.stock)),
            // keep latest product info in cart
            name: product.name,
            price: product.price,
            image: product.image,
            stock: product.stock,
          };
        });
      }
      // otherwise add new product to cart
      return [...currentItems, { ...product, quantity: 1 }];
    });
  }

  function removeFromCart(productId) {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item._id !== productId),
    );
  }

  function updateQty(productId, newQty) {
    const requestedQty = Number(newQty);

    setCartItems((currentItems) =>
      currentItems.map((item) => {
        if (item._id !== productId) return item;

        const maxQty = Math.max(1, Number(item.stock) || 1);
        const safeQty = Number.isFinite(requestedQty) ? requestedQty : 1;

        return {
          ...item,
          quantity: Math.min(Math.max(safeQty, 1), maxQty),
        };
      }),
    );
  }

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  
  const cartTotal = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + Number(item.price) * item.quantity,
      0,
    );
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartCount,
        cartItems,
        cartTotal,
        clearCart,
        addToCart,
        removeFromCart,
        updateQty,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
