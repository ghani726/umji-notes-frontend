import { useState } from "react";
import toast from "react-hot-toast";
import { ColRequest } from "../../../api/NoteAPI";
import useAuth from "../../../hooks/Auth";

const Card = ({ title, fullName, email, permission, noteID, GetData }) => {
	const [isLoading, setIsLoading] = useState(false);
	const { accessToken } = useAuth();
	const handleSumbit = async (isAccepted = false, isRejected = false) => {
		if (!isAccepted && !isRejected) {
			return toast.error(
				<span>
					Either <strong>Accept</strong> or <strong>Reject</strong>
					the request.
				</span>,
			);
		}
		try {
			await ColRequest(noteID, accessToken, isAccepted, isRejected);
			toast.success(`${isAccepted ? "Request accepted successfully.":"Request rejected successfully."}`, {
				style: {
					maxWidth: "fit-content",
				},
				iconTheme: {
					primary: "#4a12f3",
				},
			});
			setIsLoading(false);
			GetData();
		} catch (error) {
			setIsLoading(false);
			if (Array.isArray(error.response.data.errors)) {
				error.response.data.errors.map((e) => toast.error(e.msg));
			} else if (error.response) {
				return toast.error(error.response.data.message);
			} else {
				return toast.error(error.message);
			}
		}
	};
	return (
		<div
			className={`flex bg-white break-inside-avoid flex-col p-2 justify-between items-center gap-2 w-full rounded-2xl shadow-md hover:shadow-lg sm:hover:scale-105 ease-in-out duration-300`}
		>
			<div className="flex  p-2 rounded-2xl flex-col justify-between items-center w-full">
				<h3 className="text-xl text-primary-700 font-bold w-full text-start line-clamp-3 wrap-anywhere">
					Note Title:
				</h3>
				<h3 className="font-medium w-full text-start line-clamp-3 wrap-anywhere">
					{title}
				</h3>
			</div>
			<div className="flex  p-2 rounded-2xl flex-col justify-between items-center w-full">
				<h3 className="text-xl text-primary-700 font-bold w-full text-start line-clamp-3 wrap-anywhere">
					Shared By:
				</h3>
				<h3 className="text-start w-full text-lg font-medium">
					{fullName}
				</h3>
				<p className="text-start w-full text-sm text-gray-800 dark:text-gray-300">
					{email}
				</p>
			</div>
			<div className="flex  p-2 rounded-2xl flex-col justify-between items-center w-full">
				<h3 className="text-xl text-primary-700 font-bold w-full text-start line-clamp-3 wrap-anywhere">
					Permission:
				</h3>
				<h3 className="text-start w-full text-lg font-medium">
					{permission}
				</h3>
			</div>
			<div className="flex justify-between items-center w-full">
				<button
					disabled={isLoading}
					onClick={() => {
						handleSumbit(false, true);
					}}
					className="px-4 disabled:cursor-not-allowed cursor-pointer active:scale-95 py-2 rounded-xl bg-red-600 disabled:bg-red-400 hover:bg-red-700 text-white duration-300 ease-in-out"
				>
					Reject
				</button>
				<button
					disabled={isLoading}
					onClick={() => {
						handleSumbit(true, false);
					}}
					className="px-4 disabled:bg-primary-400 disabled:active:scale-100 disabled:cursor-not-allowed cursor-pointer active:scale-95 py-2 rounded-xl bg-primary-700 text-white hover:bg-primary-800 duration-300 ease-in-out"
				>
					Accept
				</button>
			</div>
		</div>
	);
};

export default Card;
