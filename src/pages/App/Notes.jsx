import { useState } from "react";
import AddButton from "../../components/App/Notes/Main/AddButton";
import SearchBar from "../../components/App/Notes/Main/SearchBar";
import NoteModal from "../../components/App/Notes/Modal/NoteModal";
import useNotes from "../../hooks/Notes";
import NotesDisplay from "../../components/App/Notes/Main/NotesDisplay";
import NoNotes from "../../components/App/Notes/Main/NoNotes";
import ViewModal from "../../components/App/Notes/Modal/ViewModal";

const Notes = ({ GetData }) => {
	// Edit and Delete Modal States
	const [showModal, setShowModal] = useState(false);
	const [typeOfModal, setTypeOfModal] = useState("Add");
	const [showViewModal, setShowViewModal] = useState(false);
	// Search feature
	const [searchValue, setSearchValue] = useState("");

	const {
		notes,
		setNoteID,
		setNoteTitle,
		setNoteDescription,
		setNoteSelectedColor,
		setNoteAddedCollaborators,
	} = useNotes();

	//   Cancel function, Add & Edit Modal

	const Cancel = () => {
		setShowModal((prev) => !prev);
		setTypeOfModal("Add");
		setNoteID(null);
		setNoteTitle("");
		setNoteDescription("");
		setNoteSelectedColor("Default");
		setNoteAddedCollaborators([]);
	};

	return (
		<>
			<SearchBar
				searchValue={searchValue}
				setSearchValue={setSearchValue}
				ph={"Search notes..."}
			></SearchBar>
			<AddButton Cancel={Cancel} showModal={showModal}></AddButton>
			{notes.length > 0 ? (
				<NotesDisplay
					setTypeOfModal={setTypeOfModal}
					setShowModal={setShowModal}
					searchValue={searchValue}
					setShowViewModal={setShowViewModal}
					GetData={GetData}
				></NotesDisplay>
			) : (
				<NoNotes setShowModal={setShowModal}></NoNotes>
			)}

			{showModal && (
				<NoteModal
					Cancel={Cancel}
					typeOfModal={typeOfModal}
					GetData={GetData}
				></NoteModal>
			)}
			{showViewModal && (
				<ViewModal setShowViewModal={setShowViewModal}></ViewModal>
			)}
		</>
	);
};

export default Notes;
