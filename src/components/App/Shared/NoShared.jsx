import { UsersRound } from "lucide-react";

const NoShared = () => {
	return (
		<div className="flex top-0 left-0 absolute flex-col justify-center items-center w-full h-full gap-2">
			<UsersRound
				size={60}
				strokeWidth={1.2}
				className="text-secondary-800"
			></UsersRound>

			<h3 className="text-secondary-800 text-xl">
				No shared notes found
			</h3>
			{/* <button
                className="p-2 px-4 bg-primary-700 active:scale-95 duration-300 ease-in-out cursor-pointer text-white rounded-2xl text-lg"
            >
                Create One
            </button> */}
			<p className="w-2/3 text-center text-sm text-secondary-600 leading-tight">
				On this page you would see the notes shared by others to you.
			</p>
		</div>
	);
};

export default NoShared;
