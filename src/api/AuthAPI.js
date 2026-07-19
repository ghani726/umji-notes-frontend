import axios from "axios";
// import useAuth from "../hooks/Auth";

// Login API
export const Login = async (data) => {
	const res = await axios.post("http://localhost:3000/api/auth/login", data, {
		withCredentials: true, // <--- THIS IS REQUIRED
	});
	return res.data;
};
export const EditAccount = async (data, accessToken) => {
	const res = await axios.patch(
		"http://localhost:3000/api/auth/account/",
		{ ...data, token: accessToken },
		{
			withCredentials: true, // <--- THIS IS REQUIRED
		},
	);
	return res.data;
};
export const DeleteAccount = async (password, accessToken) => {
	const res = await axios.delete(
		"http://localhost:3000/api/auth/account/",
		{
			data: { password: password, token: accessToken },
		},
		{
			withCredentials: true, // <--- THIS IS REQUIRED
		},
	);
	return res.data;
};

// Automatic login using refreshToken
export const AutoLogin = async () => {
	const res = await axios.post(
		"http://localhost:3000/api/auth/login/auto",
		{},
		{
			withCredentials: true, // <--- THIS IS REQUIRED
		},
	);
	return res.data;
};

// Regsiter API
export const Register = async (data) => {
	const res = await axios.post(
		"http://localhost:3000/api/auth/register",
		data,
		{
			withCredentials: true, // <--- THIS IS REQUIRED
		},
	);

	return res.data;
};

// Refresh the Access token
export const RefreshToken = async () => {
	const res = await axios.post(
		"http://localhost:3000/api/auth/refresh-token",
		{},
		{
			withCredentials: true, // <--- THIS IS REQUIRED
		},
	);
	return res.data;
};

// Logout API

export const Logout = async (accessToken) => {
	const res = await axios.post(
		"http://localhost:3000/api/auth/logout",
		{
			token: accessToken,
		},
		{
			withCredentials: true, // <--- THIS IS REQUIRED
		},
	);
	return res.data;
};
export const LogoutFromSpecificDevice = async (deviceID, accessToken) => {
	const res = await axios.post(
		"http://localhost:3000/api/auth/logout/specific",
		{
			deviceID: deviceID,
			token: accessToken,
		},
		{
			withCredentials: true, // <--- THIS IS REQUIRED
		},
	);
	return res.data;
};
export const LogoutAll = async (accessToken) => {
	const res = await axios.post(
		"http://localhost:3000/api/auth/logout/all",
		{
			token: accessToken,
		},
		{
			withCredentials: true, // <--- THIS IS REQUIRED
		},
	);
	return res.data;
};
