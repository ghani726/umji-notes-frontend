import { useNavigate } from "react-router";
import { Logout, LogoutFromSpecificDevice } from "../../../api/AuthAPI";
import toast from "react-hot-toast";
import useAuth from "../../../hooks/Auth";
const DeviceCard = ({ os, browser, device, id }) => {
  const {
    setUser,
    setAccessToken,
    accessToken,
    setCurrentSession,
    currentSession,
  } = useAuth();

  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      const res = await Logout(accessToken);

      if (!res.isLoggedIn) {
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
      if (error.response) {
        return toast.error(error.response.data.message);
      } else {
        return toast.error(error.message);
      }
    }
  };
  const handleLogoutFromSpecificDevice = async () => {
    try {
      const res = await LogoutFromSpecificDevice(id, accessToken);

      if (res.message === "Logged out successfully from that device.") {
        toast.dismissAll();
        toast.success(
          <span>
            Logged out successfully from{" "}
            <strong>
              {browser} on ${os}
            </strong>
          </span>,
          {
            style: {
              maxWidth: "fit-content",
            },
            iconTheme: {
              primary: "#4a12f3",
            },
          },
        );
      }
    } catch (error) {
      if (error.response) {
        return toast.error(error.response.data.message);
      } else {
        return toast.error(error.message);
      }
    }
  };

  const isCurrent = currentSession === id;

  return (
    <div className="flex p-3 px-4 bg-white shadow-[0_0_10px_rgba(0,0,0,0.3)] rounded-2xl justify-between w-full items-center">
      <div className="flex flex-col justify-center items-start">
        <h4 className="font-semibold text-lg">
          {device.split(" ")[0]} | {device.split(" ")[2]}
        </h4>
        <p className="text-secondary-700">
          {browser} on {os} {id}
        </p>
      </div>

      <div className="flex flex-col ms:flex-row justify-between items-center gap-2">
        {isCurrent ? (
          <button className="p-2 px-3 text-sm rounded-xl bg-primary-700 text-white">
            Current
          </button>
        ) : null}
        <button
          onClick={() => {
            isCurrent ? handleLogout() : handleLogoutFromSpecificDevice();
          }}
          className="p-2 px-3 text-sm duration-300 ease-in-out active:scale-95 rounded-xl bg-red-500 text-white"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default DeviceCard;
