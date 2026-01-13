import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/authSlice";

const Navbar = () => {
    const { isAuthenticated, user } = useSelector((state) => state.auth);
    const { totalQuantity } = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    return (
        <nav className="flex justify-between items-center p-4 bg-gray-100 border-b">
            <div className="flex gap-4">
                <Link to="/" className="font-bold">Home</Link>
                {isAuthenticated && (
                    <Link to="/checkout" className="text-blue-600">
                        Cart ({totalQuantity})
                    </Link>
                )}
            </div>
            <div>
                {isAuthenticated ? (
                    <div className="flex gap-4 items-center">
                        <span>Hi, {user?.firstName}</span>
                        <button
                            onClick={handleLogout}
                            className="px-3 py-1 bg-red-500 text-white rounded cursor-pointer"
                        >
                            Logout
                        </button>
                    </div>
                ) : (
                    <Link to="/login" className="px-3 py-1 bg-blue-500 text-white rounded">Login</Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
