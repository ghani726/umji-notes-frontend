import { Search } from "lucide-react";
import { useEffect, useRef } from "react";

const SearchBar = ({ searchValue, setSearchValue, ph }) => {
	const search = useRef();

	useEffect(() => {
		const handleEvent = (e) => {
			if (e.key === "F1") {
				e.preventDefault();
				search.current.focus();
			}

			if (e.ctrlKey && e.key.toLowerCase() === "s") {
				e.preventDefault();
				search.current.focus();
			}
		};

		window.addEventListener("keydown", handleEvent);

		return () => window.removeEventListener("keydown", handleEvent);
	}, []);
	return (
		<div className="flex justify-center items-center w-full">
			<div className="bg-white z-5 w-xl p-2 rounded-xl flex justify-between items-center gap-3 border-2 border-transparent focus-within:border-primary-600 ease-in-out duration-300">
				<input
					ref={search}
					value={searchValue}
					type="text"
					placeholder={ph}
					className="outline-none border-none w-full px-1 peer"
					onChange={(e) => {
						setSearchValue(e.target.value);
					}}
				/>
				<span className="flex justify-center items-center peer-focus-within:text-primary-700 hover:text-white hover:bg-primary-700 ease-in-out duration-300 text-gray-500 p-1 rounded-lg">
					<Search size={20}></Search>
				</span>
			</div>
		</div>
	);
};

export default SearchBar;
