import {
	Inbox,
	NotebookPen,
	Trash2,
	UsersRound,
	CircleUserRound,
} from "lucide-react";
import { Link, useLocation } from "react-router";
const Navbar = () => {
	const location = useLocation();
	return (
		<nav
			className={`flex md:hidden justify-around items-center border-t border-t-secondary-300 gap-4 px-2.5 h-16 bg-white`}
		>
			<Link
				to={"/app/"}
				className={`p-1 w-14 flex flex-col items-center gap-1.5 rounded-xl cursor-pointer ${location.pathname === "/app/" ? "text-primary-700 hover:bg-secondary-100" : "bg-transparent text-black hover:bg-secondary-100"} active:scale-95 ease-in-out duration-200`}
			>
				<NotebookPen
					className="h-5 w-5 shrink-0"
					size={20}
				></NotebookPen>
				<p className={`font-semibold text-xs `}>Notes</p>
			</Link>
			<Link
				to={"/app/requests/"}
				className={`p-1 w-14 flex flex-col items-center gap-1.5 rounded-xl cursor-pointer ${location.pathname === "/app/requests/" ? "text-primary-700 hover:bg-secondary-100" : "bg-transparent text-black hover:bg-secondary-100"} active:scale-95 ease-in-out duration-200`}
			>
				<Inbox className="h-5 w-5 shrink-0" size={20}></Inbox>
				<p className={`font-semibold text-xs `}>Requests</p>
			</Link>
			<Link
				to={"/app/shared-notes/"}
				className={`p-1 w-14 flex flex-col items-center gap-1.5 rounded-xl cursor-pointer ${location.pathname === "/app/shared-notes/" ? "text-primary-700 hover:bg-secondary-100" : "bg-transparent text-black hover:bg-secondary-100"} active:scale-95 ease-in-out duration-200`}
			>
				<UsersRound className="h-5 w-5 shrink-0" size={20}></UsersRound>
				<p className={`font-semibold text-xs `}>Shared</p>
			</Link>
			<Link
				to={"/app/trash/"}
				className={`p-1 w-14 flex flex-col items-center gap-1.5 rounded-xl cursor-pointer ${location.pathname === "/app/trash/" ? "text-primary-700 hover:bg-secondary-100" : "bg-transparent text-black hover:bg-secondary-100"} active:scale-95 ease-in-out duration-200`}
			>
				<Trash2 className="h-5 w-5 shrink-0" size={20}></Trash2>
				<p className={`font-semibold text-xs `}>Trash</p>
			</Link>
			<Link
				to={"/app/account/"}
				className={`p-1 w-14 flex flex-col items-center gap-1.5 rounded-xl cursor-pointer ${location.pathname === "/app/account/" ? "text-primary-700 hover:bg-secondary-100" : "bg-transparent text-black hover:bg-secondary-100"} active:scale-95 ease-in-out duration-200`}
			>
				<CircleUserRound
					className="h-5 w-5 shrink-0"
					size={20}
				></CircleUserRound>
				<p className={`font-semibold text-xs `}>Account</p>
			</Link>
		</nav>
	);
};

export default Navbar;
