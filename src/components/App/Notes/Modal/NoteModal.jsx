import { X } from "lucide-react";
import { useState } from "react";
import ColorBox from "./ColorBox";
import SearchBarCol from "./SearchBarCol";
import SearchField from "./SearchField";
import AddedColField from "./AddedColField";
import toast from "react-hot-toast";
import { CreateNote, EditNote } from "../../../../api/NoteAPI";
import useAuth from "../../../../hooks/Auth";
import useNotes from "../../../../hooks/Notes";

const NoteModal = ({
	typeOfModal,
	Cancel,
	GetData,
	permissionsEdit = null,
}) => {
	// Loading State
	const [isLoading, setIsLoading] = useState(false);

	// Input from Edit Card
	const {
		noteID,
		noteTitle,
		noteDescription,
		noteSelectedColor,
		noteAddedCollaborators,
	} = useNotes();

	// Form Details
	const [title, setTitle] = useState(noteTitle);
	const [description, setDescription] = useState(noteDescription);
	const [selectedColor, setSelectedColor] = useState(noteSelectedColor);
	const [addedCollaborators, setAddedCollaborators] = useState(
		noteAddedCollaborators,
	);
	const { accessToken } = useAuth();

	// Colors Array
	const { COLORS } = useNotes();

	const handleCreation = async () => {
		setTitle((prev) => prev.trim());
		if (!title) {
			return toast.error("Title is required");
		} else if (!description) {
			return toast.error("Note is required.");
		}
		setIsLoading(true);
		try {
			const res = await CreateNote(
				title,
				description,
				selectedColor,
				addedCollaborators,
				accessToken,
			);
			if (res.message === "Note created successfully") {
				toast.success("Note created successfully!", {
					style: {
						maxWidth: "fit-content",
					},
					iconTheme: {
						primary: "#4a12f3",
					},
				});
				setIsLoading(false);
				// setShowModal(false);
				Cancel();
				GetData();
				return;
			}
		} catch (error) {
			setIsLoading(false);
			if (error.response && Array.isArray(error.response.data.errors)) {
				error.response.data.errors.map((e) => toast.error(e.msg));
			} else if (error.response) {
				return toast.error(error.response.data.message);
			} else {
				return toast.error(error.message);
			}
		}
	};

	//   Function to edit the note.
	const handleEdit = async () => {
		setTitle((prev) => prev.trim());
		if (!title) {
			return toast.error("Title is required");
		} else if (!description) {
			return toast.error("Note is required.");
		}
		setIsLoading(true);
		try {
			const res = await EditNote(
				noteID,
				accessToken,
				title,
				description,
				selectedColor,
				permissionsEdit ? null : addedCollaborators,
				permissionsEdit ? permissionsEdit : null,
			);
			if (res.message === "Note updated successfully") {
				toast.success("Note updated successfully!", {
					style: {
						maxWidth: "fit-content",
					},
					iconTheme: {
						primary: "#4a12f3",
					},
				});
				setIsLoading(false);
				// setShowModal(false);
				Cancel();
				GetData();
				return;
			}
		} catch (error) {
			setIsLoading(false);

			if (error.response && Array.isArray(error.response.data.errors)) {
				error.response.data.errors.map((e) => toast.error(e.msg));
			} else if (error.response) {
				return toast.error(error.response.data.message);
			} else {
				return toast.error(error.message);
			}
		}
	};

	//Handle the change event when a user clicks a color
	const handleColorChange = (event) => {
		setSelectedColor(event.target.value);
	};

	// Used to store the temporary values of Collaborators
	const [searchValue, setSearchValue] = useState("");
	const [colFound, setColFound] = useState(false);

	// console.log(addedCollaborators);

	return (
		<div className="fixed inset-0 z-5 backdrop-blur-sm flex justify-center items-center">
			<div
				className={`flex max-h-9/10 overflow-auto ease-in-out duration-300 animate-fade-in flex-col justify-between items-center ${selectedColor !== "Default" ? `${COLORS.filter((e) => e.name === selectedColor)[0].lightBg} ${COLORS.filter((e) => e.name === selectedColor)[0].darkBg}` : `bg-white dark:bg-[#222]`}  shadow-[0_0_10px_rgba(0,0,0,0.3)] p-4 rounded-2xl w-[90%] md:w-2/3 lg:w-1/2 gap-4 dark:text-white`}
			>
				{/* Header */}

				<div className="flex justify-between items-center w-full">
					<h2 className="font-bold text-2xl text-primary-700 dark:text-primary-300">
						{typeOfModal === "Add" ? "Add" : "Edit"} Note
					</h2>
					<span
						onClick={Cancel}
						disabled={isLoading}
						className="text-secondary-600 disabled:cursor-not-allowed hover:text-red-600 duration-300 ease-in-out"
					>
						<X></X>
					</span>
				</div>

				{/* Title and Note description input */}

				<textarea
					type="text"
					onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}
					value={title}
					onChange={(e) => {
						setTitle(e.target.value);
					}}
					className="border-none px-1 resize-none field-sizing-content h-auto outline-none max-h-40 w-full text-xl min-h-6 font-medium scrollbar-thin scrollbar-thumb-primary-700 dark:scrollbar-thumb-primary-300"
					placeholder="Title"
				/>
				<textarea
					rows="4"
					type="text"
					value={description}
					onChange={(e) => {
						setDescription(e.target.value);
						setTitle((prev) => prev.trim());
					}}
					className="border-none px-1 resize-none h-auto field-sizing-content min-h-20 scrollbar-thin scrollbar-thumb-primary-700 dark:scrollbar-thumb-primary-300 max-h-52 md:max-h-100 outline-none w-full text-sm"
					placeholder="Take a note..."
				/>

				{/* Color Box */}

				<ColorBox
					COLORS={COLORS}
					selectedColor={selectedColor}
					handleColorChange={handleColorChange}
				></ColorBox>

				{/* Collaborators Area */}

				{!permissionsEdit ? (
					<fieldset className="flex border-2 border-secondary-600 w-full rounded-2xl p-3 gap-2 justify-start items-center flex-wrap">
						<legend className="px-2 text-secondary-600">
							Collaborators:
						</legend>

						{/* Search Bar */}

						<SearchBarCol
							colFound={colFound}
							setColFound={setColFound}
							searchValue={searchValue}
							setSearchValue={setSearchValue}
						></SearchBarCol>

						{/* Search Display */}

						{colFound && (
							<SearchField
								colFound={colFound}
								setAddedCollaborators={setAddedCollaborators}
							></SearchField>
						)}

						{/* Added Collaborators Area */}

						{addedCollaborators && addedCollaborators.length > 0 ? (
							<AddedColField
								addedCollaborators={addedCollaborators}
								setAddedCollaborators={setAddedCollaborators}
							></AddedColField>
						) : null}
					</fieldset>
				) : null}

				{/* Buttons */}

				<div className="flex justify-end items-center w-full gap-2">
					<button
						onClick={Cancel}
						disabled={isLoading}
						className="px-4 disabled:cursor-not-allowed cursor-pointer active:scale-95 py-2 rounded-xl bg-secondary-100 dark:bg-secondary-800 hover:bg-secondary-200 dark:hover:bg-secondary-900 duration-300 ease-in-out"
					>
						Cancel
					</button>
					<button
						disabled={isLoading}
						onClick={
							typeOfModal === "Add"
								? handleCreation
								: typeOfModal === "Edit"
									? handleEdit
									: null
						}
						className="px-4 disabled:bg-primary-400 disabled:active:scale-100 disabled:cursor-not-allowed cursor-pointer active:scale-95 py-2 rounded-xl bg-primary-700 text-white hover:bg-primary-800 duration-300 ease-in-out"
					>
						{typeOfModal === "Add" ? "Create" : "Update"} Note
					</button>
				</div>
			</div>
		</div>
	);
};

export default NoteModal;
