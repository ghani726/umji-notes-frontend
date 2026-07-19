import { Plus } from "lucide-react";

const AddButton = ({ showModal, Cancel }) => {
	return (
		<div onClick={Cancel} className={`fixed bottom-18 md:bottom-6 right-6 z-5 md:z-10 flex justify-center items-center font-extrabold rounded-2xl min-h-12 w-12 cursor-pointer active:scale-95 bg-primary-700 text-white duration-300 ease-in-out ${showModal? "rotate-45": "rotate-0"}`}>
			<Plus strokeWidth={2.5}></Plus>
		</div>
	);
};

export default AddButton;
