
import { useEffect, useState } from 'react';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/products/')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        return response.json();
      })
      .then(data => {
        console.log('API Response:', data);
        setProducts(Array.isArray(data) ? data : data.results || []);
      })
      .catch(error => {
        console.error('Error fetching products:', error);
        setError(error.message);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <h2 className="text-center mt-10">Loading products...</h2>;
  }

  if (error) {
    return <h2 className="text-center text-red-500">{error}</h2>;
  }

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <h1 className="text-3xl font-bold text-center my-8">
        Product List
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
        {products.map(product => (
          <div
            key={product.id}
            className="bg-white shadow-md rounded-lg p-4"
          >
            <h2 className="text-xl font-semibold">{product.name}</h2>

            <p>
              Price: ₹
              {Number.isFinite(Number(product.price))
                ? Number(product.price).toFixed(2)
                : 'Price unavailable'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
