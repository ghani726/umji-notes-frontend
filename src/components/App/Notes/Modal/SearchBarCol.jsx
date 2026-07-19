import { Search } from "lucide-react";
import { useEffect } from "react";
import { CheckIfColExists } from "../../../../api/NoteAPI";
import useAuth from "../../../../hooks/Auth";
import { toast } from "react-hot-toast";
const SearchBarCol = ({ searchValue, setSearchValue, setColFound }) => {
	const { accessToken } = useAuth();

	useEffect(() => {
		const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
		setColFound(null);

		const timer = setTimeout(() => {
			if (!searchValue) {
				return;
			}
			if (!emailRegex.test(searchValue) && searchValue) {
				return toast.error("Enter a valid email address.");
			}

			(async () => {
				try {
					const res = await CheckIfColExists(
						searchValue,
						accessToken,
					);
					if (res.isFound) {
						setColFound(res.collaborator);
						toast.success("Collaborator found!", {
							style: {
								maxWidth: "fit-content",
							},
							iconTheme: {
								primary: "#4a12f3",
							},
							duration: 2000,
						});
						return;
					}
				} catch (error) {
					if (Array.isArray(error.response.data.errors)) {
						error.response.data.errors.map((e) =>
							toast.error(e.msg),
						);
					} else if (error.response) {
						return toast.error(error.response.data.message);
					} else {
						return toast.error(error.message);
					}
				}
			})();
		}, 1000);

		return () => clearTimeout(timer);
	}, [searchValue, accessToken, setColFound]);

	return (
		<div className="bg-secondary-100 dark:bg-secondary-900 dark:text-white shadow-[0_0_10px_rgba(0,0,0,0.3)] w-full p-2 rounded-xl flex justify-between items-center gap-3 border-2 border-transparent focus-within:border-primary-600 dark:focus-within:border-primary-400 ease-in-out duration-300">
			<input
				type="text"
				onChange={(e) => {
					setSearchValue(e.target.value);
				}}
				placeholder="Search people by email to add as collabrator in this note..."
				className="outline-none border-none w-full px-1 peer"
			/>
			<span className="flex justify-center items-center peer-focus-within:text-primary-700 dark:peer-focus-within:text-primary-400 hover:text-white hover:bg-primary-700 dark:hover:bg-primary-400 ease-in-out duration-300 text-gray-500 p-1 rounded-lg">
				<Search size={20}></Search>
			</span>
		</div>
	);
};

export default SearchBarCol;
