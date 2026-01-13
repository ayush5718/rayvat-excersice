import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../store/cartSlice";

const CheckoutPage = () => {
    const { items, totalPrice } = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    const handleCheckout = () => {
        alert("Thank you for your purchase.");
        dispatch(clearCart());
    };

    if (items.length === 0) {
        return (
            <div className="p-8 text-center text-xl">
                Your car is empty
            </div>
        );
    }

    return (
        <div className="p-4 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Your Checkout</h1>

            <div className="space-y-4 mb-8">
                {items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center border-b pb-4">
                        <div className="flex gap-4 items-center">
                            <img src={item.thumbnail} alt={item.title} className="w-16 h-16 object-cover rounded" />
                            <div>
                                <h3 className="font-bold">{item.title}</h3>
                                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                            <button
                                onClick={() => dispatch(removeFromCart(item.id))}
                                className="text-red-500 text-sm underline cursor-pointer"
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-gray-50 p-6 rounded shadow-sm text-right">
                <h2 className="text-xl mb-4 font-bold">Total: ${totalPrice.toFixed(2)}</h2>
                <button
                    onClick={handleCheckout}
                    className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition cursor-pointer"
                >
                    Place Order
                </button>
            </div>
        </div>
    );
};

export default CheckoutPage;
