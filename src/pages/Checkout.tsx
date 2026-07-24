import { useState } from "react";
import { deliveryFees } from "../data/deliveryFees";
import { useCart } from "../context/CartContext";

function Checkout() {
    const { cart } = useCart();

    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [contactMethod, setContactMethod] = useState("WhatsApp");

    const [deliveryMethod, setDeliveryMethod] = useState("pickup");
    const [state, setState] = useState("");
    const [city, setCity] = useState("");

    const deliveryFee =
        deliveryMethod === "pickup"
            ? 0
            : state && city
            ? deliveryFees.states[
                  state as keyof typeof deliveryFees.states
              ][city as keyof (typeof deliveryFees.states)[keyof typeof deliveryFees.states]]
            : 0;

    const total = subtotal + deliveryFee;

    const isFormValid =
        firstName.trim() !== "" &&
        lastName.trim() !== "" &&
        email.trim() !== "" &&
        phone.trim() !== "" &&
        (
            deliveryMethod === "pickup" ||
            (
                state.trim() !== "" &&
                city.trim() !== "" &&
                address.trim() !== ""
                
            )
        );

    return (
        <div className="mx-auto max-w-6xl px-6 py-10">
            <h1 className="mb-8 text-4xl font-bold">
                Checkout
            </h1>

            <div className="grid gap-10 lg:grid-cols-2">

                {/* Customer Information */}
                <div className="space-y-6">

                    <div>
                        <h2 className="mb-5 text-2xl font-bold">
                            Customer Information
                        </h2>

                        <div className="grid gap-5 md:grid-cols-2">

                            <input
                                type="text"
                                placeholder="First Name"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                className="rounded-lg border p-4"
                            />

                            <input
                                type="text"
                                placeholder="Last Name"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                className="rounded-lg border p-4"
                            />

                            <input
                                type="email"
                                placeholder="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="rounded-lg border p-4 md:col-span-2"
                            />

                            <input
                                type="tel"
                                placeholder="Phone Number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="rounded-lg border p-4 md:col-span-2"
                            />

                        </div>
                    </div>

                    <div className="pt-8">
                        
                        <h2 className="mb-5 text-2xl font-bold">
                            Delivery Information
                        </h2>

                        <textarea
                            placeholder="Full Delivery Address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="w-full rounded-lg border p-4"
                        />
                    </div>

                    <div className="pt-6">
                        <label className="mb-3 block text-lg font-semibold">
                            Preferred Contact Method
                        </label>

                        <select
                            value={contactMethod}
                            onChange={(e) => setContactMethod(e.target.value)}
                            className="w-full rounded-lg border p-4"
                        >
                            <option value="WhatsApp">WhatsApp</option>
                            <option value="Phone Call">Phone Call</option>
                            <option value="Email">Email</option>
                        </select>

                    </div>

                    <div>
                        <label className="font-semibold">
                            Delivery Method
                        </label>

                        <select
                            className="mt-2 w-full rounded-lg border p-4"
                            value={deliveryMethod}
                            onChange={(e) =>
                                setDeliveryMethod(e.target.value)
                            }
                        >
                            <option value="pickup">
                                Pickup at Store (Free)
                            </option>

                            <option value="delivery">
                                Home Delivery
                            </option>
                        </select>
                    </div>

                    {deliveryMethod === "delivery" && (
                        <>
                            <select
                                className="w-full rounded-lg border p-4"
                                value={state}
                                onChange={(e) => {
                                    setState(e.target.value);
                                    setCity("");
                                }}
                            >
                                <option value="">
                                    Select State
                                </option>

                                {Object.keys(deliveryFees.states).map(
                                    (state) => (
                                        <option
                                            key={state}
                                            value={state}
                                        >
                                            {state}
                                        </option>
                                    )
                                )}
                            </select>

                            {state && (
                                <select
                                    className="w-full rounded-lg border p-4"
                                    value={city}
                                    onChange={(e) =>
                                        setCity(e.target.value)
                                    }
                                >
                                    <option value="">
                                        Select City
                                    </option>

                                    {Object.keys(
                                        deliveryFees.states[
                                            state as keyof typeof deliveryFees.states
                                        ]
                                    ).map((city) => (
                                        <option
                                            key={city}
                                            value={city}
                                        >
                                            {city}
                                        </option>
                                    ))}
                                </select>
                            )}
                        </>
                    )}
                </div>

                {/* Order Summary */}
                <div className="rounded-2xl border bg-white p-6 shadow-lg">

                    <h2 className="mb-6 text-2xl font-bold">
                        Order Summary
                    </h2>

                    <div className="space-y-4">

                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>₦{subtotal.toLocaleString()}</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Delivery</span>
                            <span>₦{deliveryFee.toLocaleString()}</span>
                        </div>

                        <hr />

                        <div className="flex justify-between text-xl font-bold">
                            <span>Total</span>
                            <span>₦{total.toLocaleString()}</span>
                        </div>

                        <button 
                            disabled={!isFormValid}
                            className={`mt-6 w-full rounded-xl py-4 font-semibold text-white transition ${
                                isFormValid
                                    ? "bg-sky-600 hover:bg-sky-700"
                                    : "cursor-not-allowed bg-gray-400"
                            }`}
                            
                        >
                            Proceed to Payment
                        </button>

                    </div>

                </div>

            </div>
        </div>
    );
}

export default Checkout;