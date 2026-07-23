import ProductCard from "../product/ProductCard";
import { products } from "../../data/products";

function FeaturedProducts() {
    return (
        <section className="bg-gray-50 py-20">
            <div className="mx-auto max-w-7xl px-6">
                <h2 className="mb-12 text-center text-4xl font-bold">
                    Featured Products
                </h2>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            id={product.id}
                            image={product.image}
                            name={product.name}
                            price={product.price}
                            rating={5}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default FeaturedProducts;