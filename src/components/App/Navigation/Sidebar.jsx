import { Inbox, NotebookPen, Trash2, UsersRound, CircleUserRound } from "lucide-react";
import { Link, useLocation } from "react-router";

const Sidebar = ({hide}) => {
    const location = useLocation()
	return (
		<nav className={`hidden md:flex flex-col p-2 gap-2 ${hide ? "max-w-20" : "min-w-64"} h-[calc(100dvh-3.5rem)] bg-white border-r border-secondary-300 `}>
			<Link
                to={"/app/"}
				className={`py-2.5 flex items-center gap-3 ${hide ? "px-2.5 justify-center" : "px-4 justify-start"}  rounded-xl cursor-pointer ${location.pathname === "/app/" ? "bg-primary-600 text-white hover:bg-primary-700 hover:shadow-[0_0_10px_rgba(0,0,0,0.3)]" : "bg-transparent text-black hover:bg-secondary-100"} active:scale-95 ease-in-out duration-200`}
			>
                <NotebookPen className="h-5 w-5 shrink-0" size={20}></NotebookPen>
				<p className={`font-semibold text-sm ${hide ? "hidden" : "flex"}`}>Notes</p>
			</Link>
			<Link
                to={"/app/requests/"}
				className={`p-2.5 flex items-center gap-3 ${hide ? "px-2.5 justify-center" : "px-4 justify-start"}  rounded-xl cursor-pointer ${location.pathname === "/app/requests/" ? "bg-primary-600 text-white hover:bg-primary-700 hover:shadow-[0_0_10px_rgba(0,0,0,0.3)]" : "bg-transparent text-black hover:bg-secondary-100"} active:scale-95 ease-in-out duration-200`}
			>
                <Inbox className="h-5 w-5 shrink-0" size={20}></Inbox>
				<p className={`font-semibold text-sm ${hide ? "hidden" : "flex"}`}>Requests</p>
			</Link>
			<Link
                to={"/app/shared-notes/"}
				className={`p-2.5 flex items-center gap-3 ${hide ? "px-2.5 justify-center" : "px-4 justify-start"}  rounded-xl cursor-pointer ${location.pathname === "/app/shared-notes/" ? "bg-primary-600 text-white hover:bg-primary-700 hover:shadow-[0_0_10px_rgba(0,0,0,0.3)]" : "bg-transparent text-black hover:bg-secondary-100"} active:scale-95 ease-in-out duration-200`}
			>
                <UsersRound className="h-5 w-5 shrink-0" size={20}></UsersRound>
				<p className={`font-semibold text-sm ${hide ? "hidden" : "flex"}`}>Shared Notes</p>
			</Link>
			<Link
                to={"/app/trash/"}
				className={`p-2.5 flex items-center gap-3 ${hide ? "px-2.5 justify-center" : "px-4 justify-start"}  rounded-xl cursor-pointer ${location.pathname === "/app/trash/" ? "bg-primary-600 text-white hover:bg-primary-700 hover:shadow-[0_0_10px_rgba(0,0,0,0.3)]" : "bg-transparent text-black hover:bg-secondary-100"} active:scale-95 ease-in-out duration-200`}
			>
                <Trash2 className="h-5 w-5 shrink-0" size={20}></Trash2>
				<p className={`font-semibold text-sm ${hide ? "hidden" : "flex"}`}>Trash</p>
			</Link>
			<Link
                to={"/app/account/"}
				className={`p-2.5 flex items-center gap-3 ${hide ? "px-2.5 justify-center" : "px-4 justify-start"}  rounded-xl cursor-pointer ${location.pathname === "/app/account/" ? "bg-primary-600 text-white hover:bg-primary-700 hover:shadow-[0_0_10px_rgba(0,0,0,0.3)]" : "bg-transparent text-black hover:bg-secondary-100"} active:scale-95 ease-in-out duration-200`}
			>
                <CircleUserRound className="h-5 w-5 shrink-0" size={20}></CircleUserRound>
				<p className={`font-semibold text-sm ${hide ? "hidden" : "flex"}`}>Account</p>
			</Link>
		</nav>
	);
};

export default Sidebar;
