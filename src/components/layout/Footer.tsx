import { FaEnvelope, FaMapPin, FaPhone, FaFacebook, FaInstagram, FaWhatsapp, FaTiktok} from "react-icons/fa";

function Footer() {
    return (
        <footer className="bg-slate-900 text-white">
            <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">

                {/* Brand */}
                <div>
                    <h2 className="text-2xl font-bold text-sky-400">
                        Yaunkie Gadgets
                    </h2>

                    <p className="mt-4 text-gray-300">
                        Your trusted destination for genuine smartphones, laptops, accessories and
                        premium gadgets.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>

                    <ul className="space-y-3 text-gray-300">
                        <li>Home</li>
                        <li>Shop</li>
                        <li>About</li>
                        <li>Contact</li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="mb-4 text-lg font-semibold">Contact</h3>

                    <div className="space-y-3 text-gray-300">
                        <div className="flex items-center gap-2">
                            <FaMapPin size={18} />
                            <span>Aba, Abia State</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <FaPhone size={18} />
                            <span>+234 904 995 0992</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <FaEnvelope size={18} />
                            <span>yaunkiegadgetshub@gmail.com</span>
                        </div>

                    </div>
                </div>

                {/* Social */}
                <div>
                    <h3 className="mb-4 text-lg font-semibold">
                        Follow Us
                    </h3>

                    <div className="flex gap-4">

                        <FaFacebook className="cursor-pointer hover:text-sky-400" />

                        <FaInstagram className="cursor-pointer hover:text-sky-400" />

                        <FaWhatsapp className="cursor-pointer hover:text-sky-400" />

                        <FaTiktok className="cursor-pointer hover:text-sky-400" />
                        
                        
                    </div>
                </div>
            </div>

            <div className="border-t border-slate-700 py-5 text-center text-gray-400">
                © {new Date().getFullYear()} Yaunkie Gadgets Hub. All rights reserved.
            </div>
        </footer>
    );
}

export default Footer;