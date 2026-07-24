import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
    const { cart, removeFromCart, increaseQuantity, decreaseQuantity } = useCart();

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    return (
        <div className="mx-auto max-w-7xl px-6 py-10">

            <h1 className="mb-8 text-4xl font-bold">
                Shopping Cart
            </h1>

            {cart.length === 0 ? (
                <div className="rounded-xl bg-gray-100 p-10 text-center">
                    <h2 className="text-2xl font-semibold">
                        Your cart is empty 🛒
                    </h2>

                    <p className="mt-3 text-gray-600">
                        Start shopping and add amazing gadgets to your cart.
                    </p>
                </div>
            ) : (
            <div className="grid gap-10 lg:grid-cols-3">
                    
                <div className="space-y-6 lg:col-span-2">
                    {cart.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center justify-between rounded-xl border bg-white p-5 shadow-sm"
                        >

                            <div className="flex items-center gap-5">
                                <img 
                                    src={item.image}
                                    alt={item.name}
                                    className="h-24 w-24 rounded-lg object-cover" 
                                />

                                <div>
                                    <h2 className="text-xl font-semibold">
                                        {item.name}
                                    </h2>

                                    <p className="mt-2 text-sky-600 font-bold">
                                        ₦{item.price.toLocaleString()}
                                    </p>

                                    <div className="mt-4 flex items-center gap-4">

                                        <button
                                            onClick={() => decreaseQuantity(item.id)}
                                            className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
                                        >
                                            -
                                        </button>

                                        <span className="text-lg font-semibold">
                                            {item.quantity}
                                        </span>

                                        <button
                                            onClick={() => increaseQuantity(item.id)}
                                            className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-600 text-white hover:bg-sky-700"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                            </div>

                            <button
                                onClick={() => removeFromCart(item.id)}
                                className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                            >
                                Remove
                            </button>

                        </div>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="h-fit rounded-2xl border bg-white p-6 shadow-lg">

                    <h2 className="mb-6 text-2xl font-bold">
                        Order Summary
                    </h2>

                    <div className="space-y-4">
                        
                        <div className="flex justify-between">
                            <span>Items</span>
                            <span>{totalItems}</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>₦{total.toLocaleString()}</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Delivery</span>
                            <span className="text-green-600">Free</span>
                        </div>

                        <div className="flex justify-between text-xl font-bold">
                            <span>Total</span>
                            <span>₦{total.toLocaleString()}</span>
                        </div>

                        <Link 
                            to="/checkout"
                            className="mt-6 block w-full rounded-xl bg-sky-600 py-4 text-center font-semibold text-white hover:bg-sky-700">
                            Proceed to Checkout
                        </Link>
                    </div>
                </div>
            </div>

                

            )}

        </div>
    );
}

export default Cart;