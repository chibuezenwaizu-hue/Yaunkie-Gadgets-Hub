import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

type CartItem = {
    id: number;
    name: string;
    price: number;
    image: string;
    quantity: number;
};

type CartContextType = {
    cart: CartItem[];
    addToCart: (item: Omit<CartItem, "quantity">) => void;
    removeFromCart: (id: number) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>([]);

    const addToCart = (item: Omit<CartItem, "quantity">) => {
        setCart((current) => {
            const existing = current.find((p) => p.id === item.id);

            if (existing) {
                return current.map((p) =>
                    p.id === item.id
                        ? { ...p, quantity: p.quantity + 1}
                        : p
                );
            }

            return [...current, { ...item, quantity: 1 }];
        });
    };

    const removeFromCart = (id: number) => {
    setCart((current) => current.filter((item) => item.id !== id));
    }

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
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