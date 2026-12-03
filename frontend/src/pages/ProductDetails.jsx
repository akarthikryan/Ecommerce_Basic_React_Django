import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
function ProductDetail() {
    const { id } = useParams();
    const BASEURL = import.meta.env.VITE_DJANGO_BASEURL;
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await fetch(
                    `${BASEURL}/api/products/${id}/`
                );

                if (!response.ok) {
                    throw new Error(
                        `Failed to fetch product: ${response.status}`
                    );
                }

                const data = await response.json();

                setProduct(data);

            } catch (error) {
                console.error("Product API Error:", error);
                setError(error.message);

            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id, BASEURL]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;
    if (!product) return <div>Product not found</div>;

    return (

        <div className="min-h-screen bg-gray-50 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">

            <div className="mx-auto w-full max-w-6xl">

                <div className="overflow-hidden rounded-2xl bg-white shadow-md">

                    <div className="grid grid-cols-1 md:grid-cols-2">

                        {/* Product Image */}
                        <div className="flex items-center justify-center bg-gray-100 p-4 sm:p-8 lg:p-10">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="h-64 w-full rounded-xl object-contain sm:h-80 md:h-96 lg:h-112.5"
                            />
                        </div>

                        {/* Product Details */}
                        <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-12">

                            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
                                Product Details
                            </p>

                            <h1 className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl lg:text-4xl">
                                {product.name}
                            </h1>

                            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
                                {product.description}
                            </p>

                            <div className="mt-6 border-t border-gray-200 pt-6">

                                <p className="text-sm font-medium text-gray-500">
                                    Price
                                </p>

                                <p className="mt-2 text-2xl font-bold text-green-600 sm:text-3xl">
                                    ₹{Number(product.price).toFixed(2)}
                                </p>

                            </div>

                            <button
                               onClick={()=> addToCart(product)} className="mt-8 w-full rounded-xl bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition duration-300 hover:bg-blue-700 active:scale-[0.98] sm:w-auto sm:min-w-48"
                            >
                                Add to Cart
                            </button>

                            {/* Home Button */}
                            <div className="mt-6 flex items-center justify-center sm:justify-start">
                                <a
                                    href="/"
                                    className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline"
                                >
                                    &larr; Back to Home
                                </a>
                            </div>
                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default ProductDetail;

