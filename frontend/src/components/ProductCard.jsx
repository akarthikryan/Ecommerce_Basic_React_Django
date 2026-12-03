import { Link } from "react-router-dom";
function ProductCard({ product }) {
    const BASEURL = import.meta.env.VITE_DJANGO_BASEURL;
    return (
        <Link to={`/products/${product.id}`} className="bg-white p-4 rounded-lg shadow-md hover:scale-[1.02] transition-transform cursor-pointer">
            <div className="bg-white p-4 rounded-lg shadow-md">


                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover mt-4 rounded"
                />

                <h2 className="text-xl font-bold">
                    {product.name}
                </h2>

                <p className="text-gray-600">
                    {product.description}
                </p>

                <p className="text-lg font-semibold text-green-600">
                    ₹{Number(product.price).toFixed(2)}
                </p>



            </div>
        </Link>
    );
}

export default ProductCard;