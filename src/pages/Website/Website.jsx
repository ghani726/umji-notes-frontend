import { Link } from "react-router";
import useAuth from "../../hooks/Auth";


const Website = () => {
	const [isLoggedIn, setIsLoggedIn] = useAuth();

	return (
		<>
			<div className="text-3xl font-bold text-primary-700">Home</div>
			<button
				onClick={() => {
					setIsLoggedIn("Meow");
				}}
				className="bg-primary-600 p-4 text-white font-bold"
			>
				Change Value = {isLoggedIn}
			</button>
			<Link to="/app/">Notes</Link>
		</>
	);
};

export default Website;
