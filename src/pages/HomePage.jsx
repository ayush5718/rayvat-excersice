import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setProducts, setCategories, setCategory, setPagination, setLoading, setError } from "../store/productSlice";
import { addToCart } from "../store/cartSlice";

const HomePage = () => {
    const dispatch = useDispatch();
    const { items, categories, selectedCategory, skip, limit, total, loading, error } = useSelector((state) => state.products);

    // Fetch categories once
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await fetch("https://dummyjson.com/products/category-list");
                const data = await res.json();
                dispatch(setCategories(data));
            } catch (err) {
                console.error("Failed to fetch categories");
            }
        };
        fetchCategories();
    }, [dispatch]);


    useEffect(() => {
        const fetchProducts = async () => {
            dispatch(setLoading(true));
            try {
                let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
                if (selectedCategory !== "all") {
                    url = `https://dummyjson.com/products/category/${selectedCategory}?limit=${limit}&skip=${skip}`;
                }

                const res = await fetch(url);
                const data = await res.json();
                dispatch(setProducts({ products: data.products, total: data.total }));
            } catch (err) {
                dispatch(setError("Failed to fetch products"));
            } finally {
                dispatch(setLoading(false));
            }
        };
        fetchProducts();
    }, [dispatch, selectedCategory, skip, limit]);

    const handleCategoryChange = (e) => {
        dispatch(setCategory(e.target.value));
    };

    const handlePageChange = (newSkip) => {
        dispatch(setPagination(newSkip));
        window.scrollTo(0, 0);
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Products</h1>

            {/*Filter by category */}
            <div className="mb-6">
                <label className="mr-2">Filter by Category:</label>
                <select
                    value={selectedCategory}
                    onChange={handleCategoryChange}
                    className="border p-1 rounded"
                >
                    <option value="all">All Categories</option>
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>

            {loading && <p>Loading projects...</p>}
            {error && <p className="text-red-500">{error}</p>}

            {/* Producs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {items.map((product) => (
                    <div key={product.id} className="border p-4 rounded shadow hover:shadow-lg transition">
                        <img src={product.thumbnail} alt={product.title} className="w-full h-40 object-cover mb-2" />
                        <h3 className="font-bold text-lg">{product.title}</h3>
                        <p className="text-gray-600 text-sm mb-2">{product.description.substring(0, 60)}...</p>
                        <p className="font-bold text-blue-600 mb-2">${product.price}</p>
                        <button
                            onClick={() => dispatch(addToCart(product))}
                            className="w-full bg-green-500 text-white py-1 rounded cursor-pointer hover:bg-green-600"
                        >
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>

            {/* Pagination */}
            <div className="mt-8 flex justify-center gap-4">
                <button
                    disabled={skip === 0}
                    onClick={() => handlePageChange(skip - limit)}
                    className="px-4 py-2 border rounded disabled:opacity-50 cursor-pointer"
                >
                    Previous
                </button>
                <span className="py-2">
                    Page {Math.floor(skip / limit) + 1} of {Math.ceil(total / limit)}
                </span>
                <button
                    disabled={skip + limit >= total}
                    onClick={() => handlePageChange(skip + limit)}
                    className="px-4 py-2 border rounded disabled:opacity-50 cursor-pointer"
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default HomePage;
