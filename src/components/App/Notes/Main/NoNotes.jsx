import { Files } from "lucide-react";

const NoNotes = ({setShowModal}) => {
	return (
		<div className="flex top-0 left-0 absolute flex-col justify-center items-center w-full h-full gap-2">
			<Files
				size={60}
				strokeWidth={1.2}
				className="text-secondary-800"
			></Files>

			<h3 className="text-secondary-800 text-xl">
				No notes created yet?
			</h3>
			<button onClick={()=>{
                setShowModal(true)
            }} className="p-2 px-4 bg-primary-700 active:scale-95 duration-300 ease-in-out cursor-pointer text-white rounded-2xl text-lg">
				Create One
			</button>
			<p className="w-2/3 text-center text-sm text-secondary-600 leading-tight">
				Your notes would saved in your acccount, so you can
				access them anywhere
			</p>
		</div>
	);
};

export default NoNotes;
