import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";

function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    const BASEURL = import.meta.env.VITE_DJANGO_BASEURL;

    console.log("Django Base URL:", BASEURL);
    console.log("API URL:", `${BASEURL}/api/products/`);

    useEffect(() => {
        fetch(`${BASEURL}/api/products/`)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Failed to fetch products");
            }
            return response.json();
        })
        .then((data) => {
            setProducts(data);
            setLoading(false);
        })
        .catch((error) => {
            setError(error.message);
            setLoading(false);
        });
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div className="min-h-screen bg-gray-100 text-gray-800">
            <h1 className="text-3xl font-bold text-center py-6 bg-white shadow-md">
                Product List
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
                {products.length > 0 ? (
                    products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))
                ) : (
                    <p>No products available.</p>
                )}

            </div>
        </div>
    )
}

export default ProductList;