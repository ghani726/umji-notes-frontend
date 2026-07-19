import { Inbox } from "lucide-react";

const NoRequests = () => {
	return (
		<div className="flex top-0 left-0 absolute flex-col justify-center items-center w-full h-full gap-2">
			<Inbox
				size={60}
				strokeWidth={1.2}
				className="text-secondary-800"
			></Inbox>

			<h3 className="text-secondary-800 text-xl">No requests found</h3>
			{/* <button
                className="p-2 px-4 bg-primary-700 active:scale-95 duration-300 ease-in-out cursor-pointer text-white rounded-2xl text-lg"
            >
                Create One
            </button> */}
			<p className="w-2/3 text-center text-sm text-secondary-600 leading-tight">
				On this page you would see the <strong>Note Share</strong>{" "}
				requests made by others to you.
			</p>	
		</div>
	);
};

export default NoRequests;
