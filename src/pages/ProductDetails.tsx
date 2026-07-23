const ProductDetails = () => {
    return (
        <section className="max-w-7xl mx-auto px-6 py-12">
            <div className="grid md:grid-cols-2 gap-12">

                {/* Product Image */}
                <div>
                    <img 
                        src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800" 
                        alt="iPhone"
                        className="rounded-2xl w-full shadow-lg" 
                    />
                </div>

                {/* Product Info */}
                <div>
                    <h1 className="text-4xl font-bold"> iPhone 16 Pro Max</h1>

                    <p className="text-blue-600 text-3xl font-bold mt-4">₦1,450,000</p>

                    <p className="mt-6 text-gray-600 leading-8">
                        Experience Apple's most powerful smartphone with an A18 Pro chip, titanium
                        design, advanced camera system, and all-day battery Life.
                    </p>

                    <div className="mt-8">
                        <h3 className="font-semibold mb-3">Specifications</h3>

                        <ul className="space-y-2 text-gray-600">
                            <li>• 256GB Storage</li>
                            <li>• 8GB RAM</li>
                            <li>• 6.9-inch Super Retina XDR Display</li>
                            <li>• 48MP Triple Camera</li>
                            <li>• Face ID</li>
                            <li>• USB-C Charging</li>
                        </ul>
                    </div>

                    <button className="mt-10 bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition">
                        Add to Cart
                    </button>
                </div>

            </div>
        </section>
    );
};

export default ProductDetails;