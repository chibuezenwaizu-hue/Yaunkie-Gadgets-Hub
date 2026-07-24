import { useCart } from "../context/CartContext";
import { useParams } from "react-router-dom";
import { products } from "../data/products";

const ProductDetails = () => {

    const { id } = useParams();

    const product = products.find(
        (p) => p.id === Number(id)
    );

    const { addToCart} = useCart()

    if (!product) {
        return (
            <div className="p-10 text-center text-2xl">
                Product not found
            </div>
        )
    }
    return (
        <section className="max-w-7xl mx-auto px-6 py-12">
            <div className="grid md:grid-cols-2 gap-12">

                {/* Product Image */}
                <div>
                    <img 
                        src="{product.image}" 
                        alt="{product.name}"
                        className="rounded-2xl w-full shadow-lg" 
                    />
                </div>

                {/* Product Info */}
                <div>
                    <h1 className="text-4xl font-bold"> {product.name} </h1>

                    <p className="text-blue-600 text-3xl font-bold mt-4"> ₦{product.price.toLocaleString()} </p>

                    <p className="mt-6 text-gray-600 leading-8">
                        {product.description}
                    </p>

                    <div className="mt-8">
                        <h3 className="font-semibold mb-3">Specifications</h3>

                        <ul className="space-y-2 text-gray-600">
                            {product.specifications.map((spec) => (
                                <li key={spec}>• {spec}</li>
                            ))}
                        </ul>
                    </div>

                    <button
                        onClick={() =>
                            addToCart({
                                id: product.id,
                                name: product.name,
                                price: product.price,
                                image: product.image,
                            })
                        } 
                        className="mt-10 bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition"
                    >
                        Add to Cart
                    </button>
                </div>

            </div>
        </section>
    );
};

export default ProductDetails;