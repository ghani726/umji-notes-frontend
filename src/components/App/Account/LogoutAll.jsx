import { TriangleAlert } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import useAuth from "../../../hooks/Auth";

import { useNavigate } from "react-router";
import { LogoutAll } from "../../../api/AuthAPI";
const LogOutAllModal = ({ setShowLogOutAllModal }) => {
  const navigate = useNavigate();
  const { accessToken, setUser, setAccessToken, setCurrentSession } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      const res = await LogoutAll(accessToken);

      if (!res.isLoggedIn) {
        setIsLoading(false);
        toast.dismissAll();
        toast.success("Logged out successfully", {
          style: {
            maxWidth: "fit-content",
          },
          iconTheme: {
            primary: "#4a12f3",
          },
        });
        navigate("/login", { replace: true });
        setUser({});
        setAccessToken(null);
        setCurrentSession(null);
      }
    } catch (error) {
      setIsLoading(false);
      if (error.response) {
        return toast.error(error.response.data.message);
      } else {
        return toast.error(error.message);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-15 backdrop-blur-sm flex justify-center items-center">
      <div
        className={`flex max-h-9/10 overflow-auto ease-in-out duration-300 animate-fade-in flex-col justify-between items-center shadow-[0_0_10px_rgba(0,0,0,0.3)] p-8 rounded-2xl w-9/10 ms:w-md gap-3 bg-white dark:text-white`}
      >
        <div className="flex justify-center items-center p-3 rounded-full aspect-square bg-red-100 text-red-600">
          <TriangleAlert></TriangleAlert>
        </div>
        <h2 className="text-2xl font-bold -mb-1">Logout from all devices</h2>
        <p className="text-secondary-500 text-center">
          Are your sure you want to logout from all devices on which you are
          logged in?
        </p>

        <div className="flex justify-between items-center gap-4">
          <button
            onClick={() => {
              setShowLogOutAllModal(false);
            }}
            disabled={isLoading}
            className="px-6 disabled:cursor-not-allowed cursor-pointer active:scale-95 py-3 rounded-xl bg-secondary-100 dark:bg-secondary-800 hover:bg-secondary-200 disabled:active:scale-100 dark:hover:bg-secondary-900 duration-300 ease-in-out"
          >
            Cancel
          </button>
          <button
            disabled={isLoading}
            onClick={handleLogout}
            className="px-6 disabled:bg-red-400 disabled:active:scale-100 disabled:cursor-not-allowed cursor-pointer active:scale-95 py-3 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 duration-300 ease-in-out"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogOutAllModal;
