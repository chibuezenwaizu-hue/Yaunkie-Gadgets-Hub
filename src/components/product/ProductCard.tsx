import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

type ProductCardProps = {
    id: number;
    image: string;
    name: string;
    price: number;
    rating: number;
};

function ProductCard({
    id,
    image,
    name,
    price,
    rating,
}: ProductCardProps) {
    const { addToCart } = useCart();

    return (
        <div className="overflow-hidden rounded-2xl bg-white shadow-lg transition hover:-translate-y-2 hover:shadow-xl">
            {/* Product Image */}
            <img 
                src={image} 
                alt={name} 
                className="h-64 w-full object-cover"
            />

            {/* Product Details */}
            <div className="p-5">
                <h3 className="text-xl font-bold text-gray-800"> {name} </h3>
                <p className="mt-2 text-2xl font-bold text-gray-600">
                    ₦{price.toLocaleString()}
                </p>

                <p className="mt-2 text-yellow-500"> {rating}/5 </p>

                <div className="mt-6 flex gap-3">
                    <button 
                        onClick={() =>
                            addToCart({
                                id,
                                name,
                                price,
                                image,
                            })
                        }
                        className="flex-1 rounded-lg bg-sky-600 py-3 font-semibold text-white hover:bg-sky-700">
                        Add to Cart
                    </button>

                    <Link 
                        to={`/product/${id}`}
                        className="rounded-lg border border-sky-600 px-4 py-3 text-sky-600 hover:bg-sky-50"
                    >
                        View
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;