import ProductCard from "../product/ProductCard";

function FeaturedProducts() {
    return (
        <section className="bg-gray-50 py-20">
            <div className="mx-auto max-w-7xl px-6">
                <h2 className="mb-12 text-center text-4xl font-bold">
                    Featured Products
                </h2>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    <ProductCard
                        image="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"
                        name="iPhone 16 Pro Max"
                        price={2150000}
                        rating={5}
                    />

                     <ProductCard
                        image="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
                        name="MacBook Pro M4"
                        price={4200000}
                        rating={5}
                    />

                     <ProductCard
                        image="https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600"
                        name="Samsung Galaxy S25 Ultra"
                        price={1550000}
                        rating={5}
                    />
                </div>
            </div>
        </section>
    );
}

export default FeaturedProducts;