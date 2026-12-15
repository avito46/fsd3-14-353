import { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);
  const loadProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products);
      console.log(data);
    } catch (error) {
      console.log("Error:", error);
    }
  };
  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        Total {products.length} Products found
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col overflow-hidden"
          >
            <div className="h-48 w-full bg-gray-100 overflow-hidden">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="p-4 flex flex-col grow justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">
                  {item.title}
                </h2>

                <div className="flex items-center mt-1 text-sm text-amber-500 font-medium">
                  <span>★ {item.rating}</span>
                </div>
              </div>

              <div className="mt-4">
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  ${item.price}
                </h4>

                <button className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-150 cursor-pointer">
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Products;