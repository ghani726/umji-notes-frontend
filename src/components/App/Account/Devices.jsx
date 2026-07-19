import { useState } from "react";
import useAuth from "../../../hooks/Auth";
import DeviceCard from "./DeviceCard";
import LogOutAllModal from "./LogoutAll";

const Devices = () => {
  const { user } = useAuth();

  const [showLogOutAllModal, setShowLogOutAllModal] = useState(false);
  return (
    <div className="flex animate-fade-in flex-col justify-center items-center w-full bg-white p-4 rounded-2xl gap-4">
      <h2 className="text-2xl font-bold text-primary-700 w-full text-start">
        Manage your devices:
      </h2>
      <div className="flex flex-col justify-center items-center w-full gap-4">
        {user.sessions.map((s) => {
          return (
            <DeviceCard
              key={s._id}
              id={s._id}
              os={s.device?.os}
              browser={s.device?.browser}
              device={s.device?.device}
            ></DeviceCard>
          );
        })}
      </div>
      <button
        onClick={() => {
          setShowLogOutAllModal(true);
        }}
        className="p-3 px-5 cursor-pointer duration-300 ease-in-out active:scale-95 font-semibold rounded-2xl bg-primary-700 text-white"
      >
        Logout from all devices
      </button>
      {showLogOutAllModal && (
        <LogOutAllModal
          setShowLogOutAllModal={setShowLogOutAllModal}
        ></LogOutAllModal>
      )}
    </div>
  );
};

export default Devices;
