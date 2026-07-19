import { CloudBackup, PanelRightClose, PanelRightOpen } from "lucide-react";
import useAuth from "../../../hooks/Auth";
import AccountCard from "./AccountCard";
import { useState } from "react";
import toast from "react-hot-toast";

const Header = ({ hide, setHide, GetData }) => {
	const { user } = useAuth();
	const [isMenuShown, setIsMenuShown] = useState(false);
	return (
		<header className="flex justify-between items-center gap-4 p-4 bg-white max-h-14 border-b border-secondary-300">
			<div className="flex justify-between items-center gap-4">
				<div
					className="hidden md:flex justify-center items-center rounded-lg h-6.5 w-6.5"
					onClick={() => setHide((prev) => !prev)}
				>
					{hide ? (
						<PanelRightClose
							className="h-7.5 w-7.5 shrink-0"
							strokeWidth={2}
							size={24}
						/>
					) : (
						<PanelRightOpen
							className="h-7.5 w-7.5 shrink-0"
							strokeWidth={2}
							size={30}
						/>
					)}
				</div>

				<h1 className="text-primary-700 font-bold text-2xl">
					UMJI Notes
				</h1>
			</div>
			<div className="flex justify-between items-center gap-4">
				<div
					className="flex justify-center items-center cursor-pointer rounded-lg h-7.5 w-7.5"
					onClick={async () => {
						toast.loading("Fetching notes");
						await GetData();
						toast.dismissAll();
						toast.success("Notes fetched successfully", {
							style: {
								maxWidth: "fit-content",
							},
							iconTheme: {
								primary: "#4a12f3",
							},
						});
					}}
				>
					<CloudBackup
						className="h-7.5 w-7.5 shrink-0"
						strokeWidth={1.8}
						size={24}
					></CloudBackup>
				</div>
				<div
					className="flex justify-center items-center cursor-pointer bg-primary-700 font-bold text-white p-4 rounded-full h-4 w-4"
					onClick={() => {
						setIsMenuShown((prev) => !prev);
					}}
				>
					{user ? user.fullName[0].toUpperCase() : ""}
				</div>
			</div>
			{isMenuShown && (
				<AccountCard setIsMenuShown={setIsMenuShown}></AccountCard>
			)}
		</header>
	);
};

export default Header;
