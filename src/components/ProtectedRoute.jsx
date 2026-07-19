import { Navigate } from "react-router";
import useAuth from "../hooks/Auth";
import toast from "react-hot-toast";

const ProtectedRoute = ({ children }) => {
	const { isLoggedIn } = useAuth();

	if (!isLoggedIn) {
		toast.error("Please login first");
		return <Navigate to="/login" replace={true} />;
	}

	return children;
};

export default ProtectedRoute;
