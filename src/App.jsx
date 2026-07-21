import { Route, Routes } from "react-router";
import { Toaster } from "react-hot-toast";
import { SpeedInsights } from "@vercel/speed-insights/react";
import AppNotes from "./pages/App/App";
import Website from "./pages/Website/Website";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import ProtectedRoute from "./components/ProtectedRoute";
const App = () => {
	return (
		<>
		<Routes>
			<Route path="*" element={<Website></Website>}></Route>
			<Route path="/app/*" element={<ProtectedRoute><AppNotes></AppNotes></ProtectedRoute>}></Route>
			<Route path="/login" element={<Login></Login>}></Route>
			<Route path="/register" element={<Register></Register>}></Route>
		</Routes>
		<Toaster></Toaster>
		<SpeedInsights />
		</>
	);
};

export default App;
