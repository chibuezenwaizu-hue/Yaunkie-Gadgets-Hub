function Navbar() {
    return (
        <nav className="sticky top-0 z-50 bg-white shadow-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                {/* Logo */}
                <h1 className="text-2xl font-bold text-sky-600">
                    Yaunkie Gadgets
                </h1>

                {/* Navigation Links */}
                <ul className="hidden gap-8 font-medium text-gray-700 md:flex">
                    <li>
                        <a href="#" className="transition hover:text-sky-600">Home</a>
                    </li>

                    <li>
                        <a href="#" className="transition hover:text-sky-600">Shop</a>
                    </li>

                    <li>
                        <a href="#" className="transition hover:text-sky-600">About</a>
                    </li>

                    <li>
                        <a href="#" className="transition hover:text-sky-600">Contact</a>
                    </li>     
                </ul>

                {/* Right Side */}
                <button className="rounded-lg bg-sky-600 px-5 py-2 text-white transition hover:bg-sky-700">
                    Login
                </button>
            </div>
        </nav>
    );
}

export default Navbar;