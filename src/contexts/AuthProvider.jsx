import { useState } from "react";
import AuthContext from "./AuthContext";
const AuthProvider = ({ children }) => {
	const [isLoggedIn, setIsLoggedIn] = useState(false);
	const [accessToken, setAccessToken] = useState(null);

	const [currentSession, setCurrentSession] = useState(null)
	const [user, setUser] = useState({});

	return (
		<>
			<AuthContext.Provider
				value={{
					isLoggedIn,
					setIsLoggedIn,
					accessToken,
					setAccessToken,
					user,
					setUser,
					currentSession,
					setCurrentSession
				}}
			>
				{children}
			</AuthContext.Provider>
		</>
	);
};

export default AuthProvider;
