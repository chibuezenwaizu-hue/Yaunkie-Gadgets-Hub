import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";
import { ShoppingCart, Search, User, Moon } from "lucide-react";

function Navbar() {

    const { cart } = useCart();

    return (
        <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

                {/* Logo */}
                <div>
                    <h1 className="text-2xl font-extrabold text-sky-600">
                    Yaunkie Gadgets
                    </h1>

                    <p className="text-xs text-gray-500">
                        Quality Gadgets, Smart Deals..
                    </p>
                </div>
                

                {/* Desktop Navigation */}
                <ul className="hidden items-center gap-8 font-medium md:flex">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/shop">Shop</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                </ul>

                {/* Icons */}
                <div className="flex items-center gap-5">
                    <Search className="cursor-pointer hover:text-sky-600" />

                    <Link to="/cart" className="relative">
                        <ShoppingCart className="cursor-pointer hover:text-sky-600" />

                        {cart.length > 0 && (
                            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                                {cart.length}
                            </span>
                        )}
                    </Link>

                    <User className="cursor-pointer hover:text-sky-600" />

                    <Moon className="cursor-pointer hover:text-sky-600" />

                </div>
            </div>
        </nav>
    );
}

export default Navbar;