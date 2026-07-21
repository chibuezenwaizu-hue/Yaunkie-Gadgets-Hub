import { Link } from "react-router-dom";
import { ShoppingCart, Search, User, Moon } from "lucide-react";

function Navbar() {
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

                    <ShoppingCart className="cursor-pointer hover:text-sky-600" />

                    <User className="cursor-pointer hover:text-sky-600" />

                    <Moon className="cursor-pointer hover:text-sky-600" />

                </div>
            </div>
        </nav>
    );
}

export default Navbar;